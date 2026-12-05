# Submission readiness review

**Status: publication blockers remain.** Review based on the original eight-page assessment, the public GitHub repository, and the local worktree on `submission-clean`. The reviewed heads were `ca1801b` on `submission-clean` and `6c906e6` on `main`.

## Branch comparison and CI

| Commit on main absent from submission-clean | Change |
| --- | --- |
| `9671c80` | Imported Postman native workspace requests |
| `dc6b9a7` | Merged PR #1 from the submission branch |
| `5484161` | Removed the native Postman workspace folder from main |
| `cbdaad3` | Added Newman and combined Chromium/PostgreSQL workflows, runner and automation settings |
| `6c906e6` | Fixed the Newman D02 Content-Type mismatch check |

The two branch-only commits on `submission-clean` are `181e96c` and `ca1801b`. The local working tree incorporates the exact versions from `main` of both workflows, `api/run-ci.cjs`, `automation/.gitignore`, `automation/README.md` and `automation/playwright.config.ts`. This preserves the CI code while keeping the native Postman workspace and the exploratory evidence. The working-tree files still need publication together at the intended final revision. No Git commit, merge, push, history rewrite or evidence deletion was performed.

- Newman job succeeded on `main` at `6c906e6`: 74 results, six expected mismatches and zero unexpected failures. [Run 47539575103](https://github.com/naveenkumarvodnala/algohire-qa-engineer-assessment/actions/runs/47539575103)
- Playwright and PostgreSQL jobs succeeded at the same SHA. Chromium passed TC-008 and TC-015 and skipped TC-017. The PostgreSQL 17 job loaded the fixture and ran required and audit queries with `ON_ERROR_STOP=1`. [Run 47539435719](https://github.com/naveenkumarvodnala/algohire-qa-engineer-assessment/actions/runs/47539435719)
- The Newman job is guarded to run on `main`. The verified runs predate the exploratory branch tip. If the final SHA needs CI evidence, run the workflows on the intended eligible ref with the appropriate Actions secrets and check the job logs for skipped tests.

## Credentials, personal data and artifacts

| Finding | Evidence and exact remediation |
| --- | --- |
| **Visible authentication token in Postman screenshot** | `evidence/postman-screenshots/API-01-Authentication.png`, introduced by `6922395`, shows the demo API response token in plain view. The image is present on both public branches. Replace it with a fresh capture of the assertions with the response body hidden, or publish a properly redacted derivative. Treat validity as unknown and invalidate the token where the demo supports it. Even after replacement, historical blobs and cached copies may still contain it. Keep the original only in private evidence storage after approval |
| **Historical plaintext demo password** | `8da8b22` embeds a fallback in `automation/tests/admin.spec.ts`. It is reachable from the local backup and current remote `main` lineage. Current test code obtains credentials from environment variables. Approve a targeted history cleanup or a fresh sanitized public repository if the requirement applies to reachable history. No credential value is reproduced here |
| **Personal email in commit metadata** | Git records non-noreply author or committer addresses in both public branch histories. Configure GitHub noreply identity for future commits. Removal from existing history requires an approved cleanup or a fresh sanitized repository |
| **Local settings and generated or empty workspace entries** | `.codex/config.toml`, `.vscode/settings.json`, `automation/ci-logs/junit.xml`, `postman/collections/New Collection/` and `postman/environments/New Environment.environment.yaml` are tracked on the exploratory branch. Keep working settings local and, after approval, remove generated or empty workspace entries from the public tree. Preserve intentional screenshots and sanitized API exports |

The audit scanned text, extractable PDF text and workbook XML over 27 commits reachable from locally known refs and inspected all 26 tracked evidence PNGs. It found no private-key, GitHub-token, AWS-access-key or JWT pattern in those text objects. A match in the CI runner was verified as the Postman environment key used to assign an environment-provided value. This check cannot establish token expiry, external cached copies or the contents of refs absent from the local repository.

## Exploratory evidence and open coverage

All 14 charter-prefixed JSON logs and the earlier website and conflict JSON evidence parsed with ordered UTC start and finish timestamps. The new individual windows span about 2–38 seconds. The earlier website baseline spans 23.063 seconds, the E‑01 MCP pass 10.121 seconds, and the conflict-availability check 3.652 seconds. Cross-charter logs share observations. They do not accumulate into three time-boxed sessions. The [evidence index](../evidence/README.md) records each window and screenshot and the [coverage matrix](exploratory-coverage.md) records live, controlled and remaining scenarios.

- **E‑01** still needs one genuine 45–60-minute charter. Open detailed areas include the full mobile and keyboard-only reservation/contact paths, live guest-validation outcomes in an isolated instance, and cancellation of the owned record if an authorized control exists. The room calendar quote change was sampled and recorded. The booking screenshot clips the confirmation heading, so use the JSON for the exact confirmation text and dates.
- **E‑02** still needs one genuine 45–60-minute admin charter. Room edit/cancel, authorized inventory writes on owned fixtures, inbox read/unread, filter and empty-state behavior, and calendar and inbox failure paths remain open. The signed-out screenshot is paired with the JSON and HTTP trace for the protected-route outcome.
- **E‑03** still needs one genuine 45–60-minute browser network charter. Use Preserve log, Disable cache and Fetch/XHR filtering throughout. Capture a fresh live empty-availability screen if a natural interval is available. Use an isolated site with owned data to pair a real overlapping POST and its UI result. Keep the intercepted 409, timeout, malformed response and other controlled cases labeled in the evidence.

Each full charter should record actual start and end, browser environment, charter and heuristic, what was tried and observed, surprises, questions and bugs, and scenarios covered or deliberately skipped.

### E03-BUG-01

The live POST booked room 1 for 10–12 March 2027 and returned 201. The guest confirmation and admin calendar showed those dates. The exact stay excluded room 1 afterward. Read-only requests for 10–11 and 11–12 March both returned room 1, and the browser displayed its reservation link for 11–12 March. An adjacent stay starting 12 March also offered the room, which is expected. This confirms an availability defect for partial overlaps. No second live booking POST was sent, so acceptance, rejection and the resulting live UI are unverified. The generic error screen is supported by a separate locally injected 409. [Live booking](../evidence/E01-booking-retest.json) · [Admin read-back](../evidence/E02-admin-operations.json) · [Read-only comparisons](../evidence/E03-booked-room-comparison.json) · [Controlled 409](../evidence/E03-mocked-conflict.png)

## Final publication checks

The rebuilt eight-page PDF matched the complete Markdown text in order after whitespace and page footers were normalized. The local link check found no missing destinations, the Git whitespace check passed, and the SHA comparison confirmed that all six CI files match `main`.

1. Obtain a decision on remediation of the exposed token, historical demo password and email metadata before publishing another revision. Preserve evidence privately if replacing an unredacted public screenshot.
2. Complete the three time boxes, update the matrix and report, and regenerate the PDF from the same Markdown. Verify both versions and every evidence link.
3. Record the [2:45 walkthrough](walkthrough-script.md), upload it with viewer access, and place the verified link in the README and submission form. The assessment requires the live chained flow and bug reproduction. Open both the repository and video in a private window.
4. Publish the intended revision only with authorization and before **6 December 2026, 23:59 IST**. Verify the final public SHA and the URLs from a signed-out browser.

## Verification commands

From the repository root:

```powershell
git log --left-right --oneline submission-clean...main
$ciPaths = @('.github/workflows/api-tests.yml', '.github/workflows/playwright.yml', 'api/run-ci.cjs', 'automation/.gitignore', 'automation/README.md', 'automation/playwright.config.ts')
foreach ($path in $ciPaths) {
    if ((git hash-object -- $path) -ne (git rev-parse "main:${path}")) { throw "CI file differs from main in $path" }
}
git diff --exit-code HEAD -- evidence
git diff --check
git ls-files -- .env automation/.env .codex .vscode automation/ci-logs
git check-ignore automation/.env automation/reference/take-home_assessment_____qa_engineer__1_.pdf
gh run view 47539575103 --repo naveenkumarvodnala/algohire-qa-engineer-assessment --json headSha,headBranch,conclusion,jobs
gh run view 47539435719 --repo naveenkumarvodnala/algohire-qa-engineer-assessment --json headSha,headBranch,conclusion,jobs
node --check api/run-ci.cjs
```

For runtime checks use the [local Playwright and PostgreSQL commands](submission-checklist.md). To reproduce the short API chain, run requests 05, 06, 07, 10, 11, 12 and 13 in Postman with credentials entered as local values.
