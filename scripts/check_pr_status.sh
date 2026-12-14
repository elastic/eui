#!/usr/bin/env bash

# Polls the required checks of a PR until they pass, one fails or the time runs out.
#
# Usage: check_pr_status.sh <pr-url> <max-minutes>
# Optional environment variables:
#   CI_CHECK_NAME          - check that must have reported, and whose build we link to (default: kibana-ci)
#   POLL_INTERVAL_SECONDS  - time between polls (default: 180)
#
# Exits 0 when the checks passed, when a required check failed (sets `failed=true`) or when the time
# ran out (sets `pending=true`). Exits non-zero only on a script error. Sets `buildkite_url` when it finds the build.

set -euo pipefail

PR_URL="${1:-}"
MAX_MINUTES="${2:-}"

if [[ -z "$PR_URL" || ! "$MAX_MINUTES" =~ ^[0-9]+$ ]]; then
  echo "Usage: $0 <pr-url> <max-minutes>" >&2
  exit 1
fi

CI_CHECK_NAME="${CI_CHECK_NAME:-kibana-ci}"
POLL_INTERVAL_SECONDS="${POLL_INTERVAL_SECONDS:-180}"
deadline=$((SECONDS + MAX_MINUTES * 60))
buildkite_url=''
gh_error_file="$(mktemp)"
trap 'rm -f "$gh_error_file"' EXIT

while true; do
  # Errors are expected to be temporary, so they count as pending
  all_status_json="$(gh pr checks "$PR_URL" --json name,link,bucket 2> /dev/null || true)"
  if jq -e 'type == "array"' > /dev/null <<< "$all_status_json"; then
    url="$(
      jq -r --arg name "$CI_CHECK_NAME" \
        '[.[] | select(.name == $name and ((.link // "") | contains("buildkite.com")))][0].link // empty' \
        <<< "$all_status_json"
    )"
    if [[ -n "$url" && "$url" != "$buildkite_url" ]]; then
      buildkite_url="$url"
      echo "buildkite_url=$buildkite_url" >> "$GITHUB_OUTPUT"
    fi
  fi

  # Keep the error of the latest poll, so a persistent one (for example a bad token) is not lost
  status_json="$(gh pr checks "$PR_URL" --required --json name,link,bucket 2> "$gh_error_file" || true)"
  if jq -e 'type == "array" and length > 0' > /dev/null <<< "$status_json"; then
    all_num="$(jq length <<< "$status_json")"
    pending_num="$(jq '[.[] | select(.bucket == "pending")] | length' <<< "$status_json")"
    fail_num="$(jq '[.[] | select(.bucket | test("fail|cancel"))] | length' <<< "$status_json")"
    ci_reported="$(jq --arg name "$CI_CHECK_NAME" 'any(.[]; .name == $name)' <<< "$status_json")"

    if [[ "$fail_num" -gt 0 ]]; then
      message='Some CI checks failed. Please check the logs for details.'
      echo "$message"
      echo "$message" >> "$GITHUB_STEP_SUMMARY"
      echo 'failed=true' >> "$GITHUB_OUTPUT"
      exit 0
    fi

    # A CI check that has not reported yet counts as pending, so it can never pass unnoticed
    if [[ "$pending_num" -eq 0 && "$ci_reported" == 'true' ]]; then
      echo 'CI checks passed!'
      echo 'CI checks passed! :tada:' >> "$GITHUB_STEP_SUMMARY"
      exit 0
    fi
    echo "$pending_num/$all_num CI checks are pending"
  else
    echo 'No required CI checks were returned'
  fi

  if [[ "$SECONDS" -ge "$deadline" ]]; then
    echo "pending=true" >> "$GITHUB_OUTPUT"
    if [[ -s "$gh_error_file" ]]; then
      echo "The last poll failed with:" >&2
      cat "$gh_error_file" >&2
    fi
    echo "CI checks are still pending after $MAX_MINUTES minutes"
    exit 0
  fi
  sleep "$POLL_INTERVAL_SECONDS"
done
