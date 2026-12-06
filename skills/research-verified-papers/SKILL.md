---
name: research-verified-papers
description: Search and read machine-checked STEM research on certXiv.org, trace formal proof and sandbox replay evidence, search exact passages, export BibTeX/RIS/EndNote citations, and explore open formalization or reproduction challenges.
---

# Research Verified Papers on certXiv

Use the `certxiv` MCP tools to discover, read, verify, and cite articles in mathematics, computer science and AI, physics, computational chemistry, and quantitative biology.

## Tool Selection

1. **Find articles (`search_papers` or `search`):**
   - Call `search_papers` with `query`, optional `domain` (`math`, `cs`, `physics`, `chemistry`, `bio`), `tcb` (`TCB-0`..`TCB-3`), `author`, `category`, `published_since`, or `published_until`.
   - Default `scope: "native"` searches certXiv journal articles. Set `scope: "all"` only when also looking for third-party challenge listings.
2. **Inspect verification and claims (`get_paper`, `get_claim_evidence`, `get_verification_job`):**
   - Call `get_paper` for the structured record: authors, `tcb_grade`, `declared_tcb`, `declared_tier_unmet`, formal claims, sandbox replay jobs, audited references, and AI review scorecard.
   - Call `get_claim_evidence` with `paper_id` and `claim_key` to check whether a passed sandbox replay verified that exact declaration, commit, and artifact digest.
3. **Read full text and passages (`read_paper`, `search_passages`):**
   - Call `read_paper` for the Markdown article. When `truncated` is `true`, continue with `next_paper_id` and `next_offset`.
   - Call `search_passages` to locate literal phrases (`>= 3` characters) with exact versioned URLs and byte offsets.
4. **Cite accurately (`cite_paper`) and browse challenges (`list_challenges`):**
   - Always call `cite_paper` (`format: "bibtex"`, `"ris"`, or `"endnote"`) rather than hand-formatting a certXiv citation.
   - Call `list_challenges` (`kind: "formalize"`, `"close_sorrys"`, `"reproduce"`, or `"experiment"`) to find open research challenges (note: there is no prize money).

## Accuracy Guardrails

- **What a tier means:** `TCB-0` (kernel-checked formal proof in Lean 4, Rocq, Isabelle, or Agda), `TCB-1` (independently checked proof certificate such as DRAT/LRAT), `TCB-2` (reproducible sandbox computation), and `TCB-3` (audited exploratory, references checked, no machine-verified claim). A tier states what a machine checked—it is **not** human peer review and not an endorsement that a result is new or important.
- **External listings:** When `source` is not `"native"` and `evaluated_by_certxiv` is `false`, certXiv has not evaluated the work; its `TCB-3` value is a placeholder, not a tier.
