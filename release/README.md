# Release workflow

Agents own the release process. Review customer-facing change notes when needed, test the actual candidate, and approve publication. No local signing or packaging is needed.

1. From a clean up-to-date main checkout, run `python3 scripts/release-control.py prepare` to propose the next patch version and draft notes (use `--version X.Y.Z` for an explicit version). Review `release/notes.md` and open a preparation PR containing only `VERSION`, synchronized version files, `release/candidate.json` and `release/notes.md`. Remove TODOs and internal details. Merge after checks. Do not replace an already pending candidate.
2. Fetch main after the preparation merge and run `python3 scripts/release-control.py start`. This validates the reviewed source, creates an immutable version tag and dispatches the Verified release candidate workflow from that tag. If main changed beyond the reviewed files, stop rather than tag unreviewed code. The workflow runs project checks, builds once, smoke-tests the result and attaches it to a draft.
3. Test the archive attached to the draft. The successful candidate run stores `verified-release` (all distributable assets, source SHA and checksums) for 90 days.
4. From main, run `gh workflow run release-publish.yml --ref main -f candidate_run=RUN_ID -f candidate_attempt=ATTEMPT`. Approve the Production environment if configured. Publication verifies the candidate run, tag, current manifest and every byte against the draft before making the release public. It does not build or sign. Notes from main may be edited without changing the candidate manifest. Retry publication with the same candidate if distribution fails.

Configure `Production` for main only with any required reviewer. No credentials are used by PR or candidate builds. The legacy local release-it command is not the normal release path.

If a release has been published, do not replace its assets; prepare a new version instead. Do not delete or move tags. A failed or expired candidate requires explicit recovery before preparing a replacement.

Configure npm Trusted Publishing for `create-rail`, repository `sago-cream/rail`, workflow `release-publish.yml`, environment `Production`. Publication uses OIDC for the exact tarball, without a long-lived registry token. If npm already accepted this version, verify its integrity and finish GitHub publication without reuploading. See [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/).
