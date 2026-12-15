#!/bin/bash
# Aggregate the results from the parallel VRT variant steps:
# - commit any newly created reference baseline screenshots,
# - set the overall `vrt_passed` meta-data consumed by downstream steps,
# - on failure: merge per-component row fragments into a single Buildkite
#   annotation and GitHub PR comment.

set -eo pipefail

source ~/.bash_profile
source .buildkite/scripts/common/utils.sh

export GH_TOKEN="${VAULT_GITHUB_TOKEN}"

############################################################
#         One PR comment, updated on every build           #
############################################################

VRT_COMMENT_MARKER='<!-- vrt-diff-report -->'
VRT_MAX_PREVIOUS_BUILDS=10

# Print the id of the existing VRT report comment, or nothing.
find_vrt_comment_id() {
  gh api "repos/elastic/eui/issues/${BUILDKITE_PULL_REQUEST}/comments" --paginate \
    --jq "[.[] | select(.body | contains(\"${VRT_COMMENT_MARKER}\"))] | last | .id // empty" \
    2>/dev/null | tail -n 1
}

# Print the "Previous builds" section for the new comment.
# The old comment's current build moves to the top of the list.
# $1: body of the existing comment (may be empty)
make_previous_builds_html() {
  local old_body="$1"
  local entries="" current num url summary

  current="$(sed -n 's/^<!-- vrt-current: \(.*\) -->$/\1/p' <<< "${old_body}" | head -n 1)"
  if [[ -n "${current}" ]]; then
    IFS='|' read -r num url summary <<< "${current}"
    entries="- [Build #${num}](${url}) - ${summary}"$'\n'
  fi
  entries+="$(grep '^- \[Build #' <<< "${old_body}" || true)"
  entries="$(head -n "${VRT_MAX_PREVIOUS_BUILDS}" <<< "${entries}" | sed '/^$/d')"

  [[ -n "${entries}" ]] || return 0
  printf '\n<details>\n<summary>Previous builds</summary>\n<br>\n\n%s\n\n</details>\n' "${entries}"
}

# Create the VRT report comment, or update it in place.
# Sets the `vrt_comment_url` meta-data when the comment is posted.
# $1: report body (markdown/html)
# $2: one-line summary of this build, e.g. "10 visual differences"
upsert_vrt_comment() {
  local report="$1" summary="$2"
  local comment_id old_body body url

  comment_id="$(find_vrt_comment_id || true)"
  old_body=""
  if [[ -n "${comment_id}" ]]; then
    old_body="$(gh api "repos/elastic/eui/issues/comments/${comment_id}" --jq .body 2>/dev/null || true)"
  fi

  body="${VRT_COMMENT_MARKER}"$'\n'
  body+="<!-- vrt-current: ${BUILDKITE_BUILD_NUMBER}|${BUILDKITE_BUILD_URL}|${summary} -->"$'\n'
  body+="${report}"
  body+="$(make_previous_builds_html "${old_body}")"

  if [[ -n "${comment_id}" ]] && url="$(jq -n --arg body "${body}" '{body: $body}' \
    | gh api -X PATCH "repos/elastic/eui/issues/comments/${comment_id}" --input - --jq .html_url 2>/dev/null)"; then
    :
  elif url="$(gh pr comment "${BUILDKITE_PULL_REQUEST}" --repo elastic/eui \
    --body-file <(printf '%s' "${body}") 2>/dev/null)"; then
    :
  else
    echo "Failed to post PR comment (GH_TOKEN missing or gh CLI error); skipping"
    return 0
  fi
  buildkite-agent meta-data set vrt_comment_url "${url}"
}

############################################################
#              Aggregate per-variant results               #
############################################################

get_vrt_variants _VARIANTS

all_skipped=true
any_failed=false

for _variant in "${_VARIANTS[@]}"; do
  _result="$(buildkite-agent meta-data get "vrt_passed_${_variant}" --default "")"
  echo "VRT result ${_variant}: ${_result:-missing}"
  if [[ -z "${_result}" ]]; then
    echo "Variant ${_variant} did not report a result."
    buildkite-agent meta-data set vrt_passed "error"
    exit 1
  fi
  [[ "${_result}" != "skipped" ]] && all_skipped=false
  [[ "${_result}" == "false" ]] && any_failed=true
done

if [[ "${all_skipped}" == "true" ]]; then
  buildkite-agent meta-data set vrt_passed "skipped"
  exit 0
fi

############################################################
#          Commit any new baselines (first run)            #
############################################################

echo "+++ Checking for new VRT baselines"
mkdir -p "${VRT_DIR}/new-baselines"

if buildkite-agent artifact download "${VRT_DIR}/new-baselines/*.png" . \
  && compgen -G "${VRT_DIR}/new-baselines/"*.png > /dev/null 2>&1; then
  echo "+++ Committing new VRT baseline screenshots (first run)"
  mkdir -p "${REF_DIR}"
  cp "${VRT_DIR}/new-baselines/"*.png "${REF_DIR}/"

  github_user_vault="secret/ci/elastic-eui/github_machine_user"
  git config --local user.name "$(retry 5 vault read -field=name "${github_user_vault}")"
  git config --local user.email "$(retry 5 vault read -field=email "${github_user_vault}")"
  gh auth setup-git
  git add -- "${REF_DIR}"
  git commit -m "chore(eui): add VRT baseline screenshots" --no-verify
  git_push_to_pr_branch
  echo "New VRT baseline screenshots committed and pushed"
fi

############################################################
#                 On pass: nothing more to do              #
############################################################

if [[ "${any_failed}" == "false" ]]; then
  buildkite-agent meta-data set vrt_passed "true"
  # Don't leave an outdated diff table behind
  if [[ -n "$(find_vrt_comment_id || true)" ]]; then
    upsert_vrt_comment "## :white_check_mark: Visual regression tests passed" "passed"
  fi
  exit 0
fi

############################################################
#           On failure: annotation + PR comment            #
############################################################

echo "^^^ +++"
echo "Visual regression tests failed."

total_count=0
for _variant in "${_VARIANTS[@]}"; do
  _count="$(buildkite-agent meta-data get "diff_count_${_variant}" --default "0")"
  total_count=$(( total_count + _count ))
done

if [[ "${total_count}" -eq 0 ]]; then
  echo "No diff images found. This looks like an infrastructure failure."
  echo "Check the Playwright output in the parallel VRT steps for connection or timeout errors."
  buildkite-agent meta-data set vrt_passed "error"
  exit 1
fi

# "false" is reserved for "visual differences were found"
buildkite-agent meta-data set vrt_passed "false"

echo "Found ${total_count} visual difference(s) across all variants. Generating report..."

buildkite-agent artifact download "${VRT_DIR}/annotation-rows/*" . 2>/dev/null || true
buildkite-agent artifact download "${VRT_DIR}/pr-comment-rows/*" . 2>/dev/null || true

# Merge per-variant row files into one table per component.
# $1: directory of `component__variant.html` row fragments
make_tables_from_rows() {
  local rows_dir="$1"
  local tables=""
  local components=()
  local f component _variant rows count seen c

  if [[ ! -d "${rows_dir}" ]]; then
    printf '%s' ""
    return
  fi

  while IFS= read -r f; do
    [[ -n "${f}" ]] || continue
    component="$(basename "${f}")"
    component="${component%%__*}"
    seen=false
    for c in "${components[@]}"; do
      if [[ "${c}" == "${component}" ]]; then
        seen=true
        break
      fi
    done
    [[ "${seen}" == "false" ]] && components+=("${component}")
  done < <(find "${rows_dir}" -type f -name '*.html' 2>/dev/null | sort)

  for component in "${components[@]}"; do
    rows=""
    for _variant in "${_VARIANTS[@]}"; do
      f="${rows_dir}/${component}__${_variant}.html"
      [[ -f "${f}" ]] && rows+="$(cat "${f}")"
    done
    count=$(echo "${rows}" | grep -c '<tr>' || true)
    tables+="
<p><strong>${component}</strong> (${count} difference$([ "${count}" -ne 1 ] && echo 's'))</p>
<table>
<thead>
  <tr><th>Story</th><th>Diff %</th><th>Before</th><th>After</th><th>Diff</th></tr>
</thead>
<tbody>${rows}
</tbody>
</table>
"
  done

  printf '%s' "${tables}"
}

annotation_tables="$(make_tables_from_rows "${VRT_DIR}/annotation-rows")"
pr_comment_tables="$(make_tables_from_rows "${VRT_DIR}/pr-comment-rows")"

make_report_html() {
  local tables="$1"
  cat << DIFF_HTML
## :camera: ${total_count} visual difference(s) found

Look at the visual diff below. If everything is expected, run [Approve visual changes](${BUILDKITE_BUILD_URL}) to update baselines, re-run the job or make appropriate fixes.

See the [visual regression testing](https://github.com/elastic/eui/blob/main/wiki/contributing-to-eui/testing/visual-regression-testing.md) wiki for more information.

<details>
<summary>Expand to review</summary>
<br>
${tables}
</details>
DIFF_HTML
}

annotation_body="$(make_report_html "${annotation_tables}")"
pr_comment_body="$(make_report_html "${pr_comment_tables}")"

buildkite-agent annotate --style "error" --context "vrt-diff" \
  <<< "${annotation_body}"

# GitHub enforces a 65536-character limit on PR comment bodies.
if [[ "${#pr_comment_body}" -gt 60000 ]]; then
  truncated="${pr_comment_body:0:60000}"
  if [[ "${truncated}" == *"</tr>"* ]]; then
    truncated="${truncated%"${truncated##*</tr>}"}"
  fi
  pr_comment_body="${truncated}"$'\n</tbody>\n</table>\n</details>\n\n_Table truncated - see the [Buildkite annotation]('"${BUILDKITE_BUILD_URL}"') for the full diff._'
fi

upsert_vrt_comment "${pr_comment_body}" "${total_count} visual difference$([ "${total_count}" -ne 1 ] && echo s)"

exit 1
