---
name: prepare-certxiv-submission
description: Prepare a manuscript for submission to certXiv.org by checking references, reviewing the six-dimension AI review rubric, verifying TCB tier requirements, and guiding the human author to submit or connect their account.
---

# Prepare a Manuscript for certXiv

Help an author get a STEM manuscript ready for publication on `certXiv.org` ($0 to publish, $0 to read, no affiliation or endorsement required).

## Pre-Submission Checklist

1. **Read current rules (`submission_guide` & `get_review_rubric`):**
   - Call `submission_guide` for current manuscript requirements, age/guardian rules (13+, parent/guardian email confirmation for ages 13–17), and tier definitions.
   - Call `get_review_rubric` to review the six dimensions, weights, and score anchors used by the public AI review scorecard.
2. **Audit every reference (`check_citations`):**
   - Pass the manuscript's BibTeX or reference list to `check_citations`.
   - Any `ghost_doi` or `mismatch` blocks publication on certXiv and must be resolved before submitting.
3. **Match the verification tier to the artifact:**
   - `TCB-0`, `TCB-1`, and `TCB-2` require a public HTTPS repository (`source_repo_url`) holding the formal proof, certificate, or reproducible code that runs in a network-isolated sandbox (`--network none`).
   - Authors must be human beings who take responsibility for the work; AI models and proof tools belong in AI provenance disclosures, never in the author byline.
4. **Stage & Publish via Step-Up OAuth on `/mcp`:**
   - Call `preview_submission` (or `preview_open_challenge` for a proposed experiment) directly on `https://certxiv.org/mcp` (or `/MCP`).
   - If the author is not yet connected, `certXiv` returns an OAuth 2.1 challenge so your MCP client opens sign-in (1-tap passkey or 6-digit email code) or 1-field email account creation (with optional passkey setup) and retries automatically.
   - Once `preview_submission` returns `ready: true` and a `submission_id`, call `submit_paper` with that `submission_id` so the human author approves publication via the MCP prompt or the returned `approval_url` (`https://certxiv.org/account/submission-drafts/<submission_id>`).
