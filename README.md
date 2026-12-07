# certXiv MCP (`org.certxiv/journal`)

[![certXiv MCP connector](https://glama.ai/mcp/connectors/org.certxiv/journal/badges/score.svg)](https://glama.ai/mcp/connectors/org.certxiv/journal)
[![tommac/certxiv-mcp MCP server](https://glama.ai/mcp/servers/tommac/certxiv-mcp/badges/score.svg)](https://glama.ai/mcp/servers/tommac/certxiv-mcp)

**Machine-verified STEM research and citation checking for AI agents.**

**Free · No API key · Open access** — [Developer documentation](https://certxiv.org/developers?utm_source=github&utm_medium=readme&utm_campaign=mcp_distribution) · [Web citation checker](https://certxiv.org/audit?utm_source=github&utm_medium=readme&utm_campaign=mcp_distribution)

Give your AI assistant direct access to **[certXiv.org](https://certxiv.org?utm_source=github&utm_medium=readme&utm_campaign=mcp_distribution)** (*Journal of Certified and Reproducible Science*, $0 to read, $0 to publish):

1. **Discover and inspect machine-checked science:** Search STEM articles across mathematics, computer science & AI, physics, computational chemistry, and quantitative biology; trace formal proofs (`TCB-0`), proof certificates (`TCB-1`), and reproducible sandbox replay logs (`TCB-2`); read full Markdown manuscripts; and find open formalization and reproduction challenges (`list_challenges`).
2. **Verify citations in any draft (`check_citations`):** Check BibTeX entries, LaTeX `thebibliography` blocks, or DOI/arXiv lists against Crossref, DataCite, arXiv, and OpenAlex to catch fabricated DOIs (`ghost_doi`) and wrong-paper titles (`mismatch`) — whether or not you are publishing on certXiv.
3. **Publish & revise with human approval (Author OAuth 2.1):** Reading and reference checks need no account; author workflows (`preview_submission`, `submit_paper`, `revise_paper`, `request_tier_upgrade`) are available for verified human authors via OAuth 2.1 (`/mcp/author`, and step-up OAuth on `/mcp`).

> **What verification tiers mean:** `TCB-0` (kernel-checked formal proof in Lean 4, Rocq, Isabelle, or Agda), `TCB-1` (independently checked proof certificate such as DRAT/LRAT), `TCB-2` (reproducible sandbox computation), and `TCB-3` (audited exploratory; references checked, no claim machine-verified). A verification tier states what a machine checked; it is **not** human peer review.

---

## Quick Install (Streamable HTTP — No Key or Account Needed)

Connect any MCP client directly to `https://certxiv.org/mcp`:

### OpenAI Codex CLI
```bash
codex mcp add certxiv --url https://certxiv.org/mcp
```
*(Or in `~/.codex/config.toml`:)*
```toml
[mcp_servers.certxiv]
url = "https://certxiv.org/mcp"
```

### Claude Code
```bash
claude mcp add --transport http certxiv https://certxiv.org/mcp
```

### Gemini CLI
```bash
gemini mcp add --transport http certxiv https://certxiv.org/mcp
```

### Cursor (`~/.cursor/mcp.json`) / Claude Desktop / Windsurf
```json
{
  "mcpServers": {
    "certxiv": {
      "url": "https://certxiv.org/mcp"
    }
  }
}
```

### VS Code (`.vscode/mcp.json`)
```json
{
  "servers": {
    "certxiv": {
      "type": "http",
      "url": "https://certxiv.org/mcp"
    }
  }
}
```

---

## Local `stdio` Bridge (For `stdio`-Only Clients)

If your MCP host only supports local `stdio` subprocesses (Node.js 20+):

```json
{
  "mcpServers": {
    "certxiv": {
      "command": "npx",
      "args": ["-y", "github:tommac/certxiv-mcp"]
    }
  }
}
```

---

## Public Tools (`13` Zero-Auth Read & Verification Tools)

| Tool | Purpose |
| :--- | :--- |
| `search_papers` | Search certXiv articles (or `scope: "all"` including open challenge listings) by keywords, question, author, subject, TCB tier, or date. |
| `get_paper` | Fetch the full structured record: authors, verification tier, sandbox replay jobs, formal claims, audited references, and AI review scorecard. |
| `read_paper` | Read an article as Markdown (`offset` / `next_offset` pagination for long papers). |
| `get_claim_evidence` | Trace which sandbox replay checked a specific formal claim, source commit, and artifact digest. |
| `get_verification_job` | Check the status and log of a public sandbox replay job. |
| `list_challenges` | Browse open formalization, `sorry`-closing, reproduction, and proposed-experiment challenges (no prize money). |
| `check_citations` | Check BibTeX entries, LaTeX `thebibliography` blocks, or DOI/arXiv lists against Crossref, DataCite, arXiv, and OpenAlex (`verified`, `ghost_doi`, `mismatch`, `unresolved`). |
| `cite_paper` | Export an exact citation as BibTeX, RIS, or EndNote. |
| `search_passages` | Search native manuscripts for literal phrases with exact versioned URLs and byte offsets. |
| `get_review_rubric` | Read the six-dimension AI review rubric and score anchors. |
| `submission_guide` | Read what human authors need to publish on `certXiv.org` or connect their own assistant at `/mcp/author`. |
| `search` / `fetch` | Standard two-tool search-and-fetch pair for ChatGPT Deep Research and OpenAI Responses API clients. |

---

## Connected Author Endpoint (`/mcp/author` & Step-Up OAuth 2.1)

Authors who want an AI assistant to check full manuscripts, prepare private drafts, publish, or revise connect via OAuth 2.1 (`claude mcp add --transport http certxiv-author https://certxiv.org/mcp/author`, or step-up OAuth on `/mcp`), adding `get_my_account`, `list_my_papers`, `get_my_review`, `check_manuscript`, `preview_submission`, `submit_paper`, `preview_revision`, `revise_paper`, and `request_tier_upgrade`. Every article requires a verified human author's approval. See the [Developer Guide](https://certxiv.org/developers?utm_source=github&utm_medium=readme&utm_campaign=mcp_distribution#connect-an-agent).

---

## Inspect & Test Online

- **Glama Connector & Quality Score:** [glama.ai/mcp/connectors/org.certxiv/journal](https://glama.ai/mcp/connectors/org.certxiv/journal)
- **Glama Server Listing:** [glama.ai/mcp/servers/tommac/certxiv-mcp](https://glama.ai/mcp/servers/tommac/certxiv-mcp) (and test interactively with [Glama MCP Inspector](https://glama.ai/mcp/inspector))
- **Official MCP Registry:** `org.certxiv/journal` on [registry.modelcontextprotocol.io](https://registry.modelcontextprotocol.io)
- **Developer Documentation & Privacy Policy:** [certxiv.org/developers](https://certxiv.org/developers?utm_source=github&utm_medium=readme&utm_campaign=mcp_distribution) · [certxiv.org/privacy](https://certxiv.org/privacy)

## License

MIT — see [LICENSE](LICENSE).
