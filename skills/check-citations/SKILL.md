---
name: check-citations
description: Verify BibTeX bibliographies, LaTeX thebibliography blocks, or lists of DOIs and arXiv IDs against Crossref, DataCite, arXiv, and OpenAlex using certXiv's check_citations tool to catch non-existent DOIs and mismatched titles.
---

# Check Citations with certXiv

Use the `certxiv` MCP server's `check_citations` tool whenever a user wants to audit references in a draft paper, verify BibTeX entries before submission, or check whether DOIs and arXiv identifiers exist and match their titles.

## Workflow

1. **Collect the reference input:** Pass BibTeX entries, a LaTeX `\begin{thebibliography}...\end{thebibliography}` block, or a plain list of DOIs and arXiv IDs (up to 200 KiB per call) in the `references` string argument of `check_citations`.
2. **Interpret every status accurately:**
   - `verified`: Found in Crossref, DataCite, arXiv, or OpenAlex and the title matches.
   - `ghost_doi`: The identifier does not exist in any registry. Flag for immediate correction or removal.
   - `mismatch`: The identifier exists, but belongs to a different work than the cited title. Show both the cited title and the registry record so the author can fix it.
   - `unresolved`: Could not be checked conclusively. **Never claim an `unresolved` entry is fabricated.** Inspect `resolver`:
     - If `resolver` starts with `registered-with-` (for example `registered-with-op` or `registered-with-jalc`), the DOI exists with another registration agency whose metadata certXiv cannot compare.
     - If `summary.lookup_failed > 0` or `resolver` is `network-timeout` or ends in `-http-error`, `-unreadable-answer`, or `-queue-timeout` (such as `arxiv-queue-timeout`), the upstream registry did not answer in time; retry those entries after a brief pause.
3. **Privacy note:** `check_citations` does not store the user's reference list; only public registry records are cached.
