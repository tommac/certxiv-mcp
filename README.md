# certXiv MCP (`org.certxiv/journal`)

[![certXiv MCP connector](https://glama.ai/mcp/connectors/org.certxiv/journal/badges/score.svg)](https://glama.ai/mcp/connectors/org.certxiv/journal)
[![tommac/certxiv-mcp MCP server](https://glama.ai/mcp/servers/tommac/certxiv-mcp/badges/score.svg)](https://glama.ai/mcp/servers/tommac/certxiv-mcp)

Unified Model Context Protocol (MCP) connector, zero-dependency `stdio` bridge, and reusable agent skills for **[certXiv.org](https://certxiv.org)** (*Journal of Certified and Reproducible Science*) — an open-access journal ($0 to read, $0 to publish) for STEM research in mathematics, computer science and AI, physics, computational chemistry, and quantitative biology where references are resolved against scholarly registries and proofs or code are replayed in an isolated sandbox. Reading and reference checks need no account; author actions (`preview_submission`, `submit_paper`, `revise_paper`) automatically trigger OAuth 2.1 step-up sign-in (passkey or 6-digit email code) or email-only account creation.

> **What verification tiers mean:** `TCB-0` (kernel-checked formal proof in Lean 4, Rocq, Isabelle, or Agda), `TCB-1` (independently checked proof certificate such as DRAT/LRAT), `TCB-2` (reproducible sandbox computation), and `TCB-3` (audited exploratory; references checked, no claim machine-verified). A verification tier states what a machine checked; it is **not** human peer review.

---

## Connect Directly (Recommended — Streamable HTTP, No Key Needed)

Every modern MCP client can connect directly to `https://certxiv.org/mcp` with no API key, account, or local installation:

### Claude Code
```bash
claude mcp add --transport http certxiv https://certxiv.org/mcp
```

### OpenAI Codex CLI (`~/.codex/config.toml`)
```toml
[mcp_servers.certxiv]
url = "https://certxiv.org/mcp"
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

## Tools Exposed (`13` Read-Only Tools)

| Tool | Purpose |
| :--- | :--- |
| `search_papers` | Search certXiv articles (or `scope: "all"` including open challenge listings) by keywords, question, author, subject, TCB tier, or date. |
| `get_paper` | Fetch the full structured record: authors, verification tier, sandbox replay jobs, formal claims, audited references, and AI review scorecard. |
| `read_paper` | Read an article as Markdown (`offset` / `next_offset` pagination for long papers). |
| `cite_paper` | Export an exact citation as BibTeX, RIS, or EndNote. |
| `check_citations` | Check BibTeX entries, LaTeX `thebibliography` blocks, or DOI/arXiv lists against Crossref, DataCite, arXiv, and OpenAlex (`verified`, `ghost_doi`, `mismatch`, `unresolved`). |
| `list_challenges` | Browse open formalization, `sorry`-closing, reproduction, and proposed-experiment challenges (no prize money). |
| `get_claim_evidence` | Trace which sandbox replay checked a specific formal claim, source commit, and artifact digest. |
| `search_passages` | Search native manuscripts for literal phrases with exact versioned URLs and byte offsets. |
| `get_verification_job` | Check the status and log of a public sandbox replay job. |
| `get_review_rubric` | Read the six-dimension AI review rubric and score anchors. |
| `submission_guide` | Read what human authors need to publish on `certXiv.org` or connect their own assistant at `/mcp/author`. |
| `search` / `fetch` | Standard two-tool search-and-fetch pair for ChatGPT Deep Research and OpenAI Responses API clients. |

---

## Inspect & Test Online on Glama

You can inspect all 13 tool schemas, check live endpoint health, and test `org.certxiv/journal` online:

- **Glama Connector & Quality Score:** [glama.ai/mcp/connectors/org.certxiv/journal](https://glama.ai/mcp/connectors/org.certxiv/journal)
- **Glama Server Listing:** [glama.ai/mcp/servers/tommac/certxiv-mcp](https://glama.ai/mcp/servers/tommac/certxiv-mcp) (and test interactively with [Glama MCP Inspector](https://glama.ai/mcp/inspector))
- **Official MCP Registry:** `org.certxiv/journal` on [registry.modelcontextprotocol.io](https://registry.modelcontextprotocol.io)
- **Developer Documentation & Privacy Policy:** [certxiv.org/developers](https://certxiv.org/developers) · [certxiv.org/privacy](https://certxiv.org/privacy)

## License

MIT — see [LICENSE](LICENSE).
