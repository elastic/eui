#!/usr/bin/env bash

# Posts a Slack message when a workflow of the nightly Kibana chain could not complete.
#
# Required environment variables:
#   SLACK_WEBHOOK_URL - Slack incoming webhook
#   WORKFLOW_NAME     - name of the workflow that did not complete
#   RUN_URL           - link to the workflow run
#   RERUN_URL         - link to the workflow that starts a new nightly
# Optional:
#   OUTCOME           - `failed` (default) or `cancelled`

set -euo pipefail

if [[ -z "${SLACK_WEBHOOK_URL:-}" ]]; then
  echo "::error::KIBANA_NIGHTLY_SLACK_WEBHOOK is not set"
  exit 1
fi

OUTCOME="${OUTCOME:-failed}"

payload="$(
  jq -nc \
    --arg workflow "${WORKFLOW_NAME:?}" \
    --arg outcome "$OUTCOME" \
    --arg run_url "${RUN_URL:?}" \
    --arg rerun_url "${RERUN_URL:?}" \
    '
    def button($text; $url): { type: "button", text: { type: "plain_text", text: $text }, url: $url };
    ":warning: EUI nightly was not able to complete" as $title
    | {
        text: $title,
        blocks: [
          {
            type: "section",
            text: { type: "mrkdwn", text: "*\($title)*\n`\($workflow)` \($outcome) before Kibana CI could be reported." }
          },
          {
            type: "actions",
            elements: [ button("Workflow run"; $run_url), button("Run new nightly"; $rerun_url) ]
          }
        ]
      }'
)"

curl -fsSL -X POST -H 'Content-type: application/json' --data "$payload" "$SLACK_WEBHOOK_URL"
