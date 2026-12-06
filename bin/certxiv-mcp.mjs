#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio-to-Streamable-HTTP bridge for certXiv (https://certxiv.org/mcp).
 * Lets stdio-only MCP clients run `npx -y certxiv-mcp` locally while forwarding JSON-RPC 2.0
 * messages to certXiv's public read-only Streamable HTTP endpoint.
 */
import readline from "node:readline";

const DEFAULT_ENDPOINT = "https://certxiv.org/mcp";

export function startBridge({
  endpoint = process.env.CERTXIV_MCP_URL || DEFAULT_ENDPOINT,
  input = process.stdin,
  output = process.stdout,
  fetchImpl = globalThis.fetch,
} = {}) {
  let sessionId = null;

  const rl = readline.createInterface({
    input,
    crlfDelay: Infinity,
    terminal: false,
  });

  let queue = Promise.resolve();

  rl.on("line", (rawLine) => {
    const line = rawLine.trim();
    if (!line) return;
    queue = queue.then(() => handleLine(line)).catch((err) => {
      process.stderr.write(`[certxiv-mcp] unexpected error: ${err?.message || err}\n`);
    });
  });

  async function handleLine(line) {
    let msg;
    try {
      msg = JSON.parse(line);
    } catch {
      output.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: null,
          error: { code: -32700, message: "Parse error" },
        }) + "\n"
      );
      return;
    }

    const isNotification =
      msg && typeof msg === "object" && !Array.isArray(msg) && !Object.prototype.hasOwnProperty.call(msg, "id");

    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "User-Agent": "certxiv-mcp/0.1.0",
    };
    if (sessionId) {
      headers["Mcp-Session-Id"] = sessionId;
    }

    try {
      const resp = await fetchImpl(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(msg),
      });

      const returnedSession = resp.headers.get("mcp-session-id");
      if (returnedSession) {
        sessionId = returnedSession;
      }

      if (isNotification || resp.status === 202 || resp.status === 204) {
        return;
      }

      const contentType = resp.headers.get("content-type") || "";
      const bodyText = await resp.text();

      if (!resp.ok) {
        output.write(
          JSON.stringify({
            jsonrpc: "2.0",
            id: msg.id ?? null,
            error: {
              code: -32603,
              message: `Upstream HTTP ${resp.status}: ${bodyText.slice(0, 300)}`,
            },
          }) + "\n"
        );
        return;
      }

      if (contentType.includes("text/event-stream")) {
        for (const sseLine of bodyText.split(/\r?\n/)) {
          if (sseLine.startsWith("data:")) {
            const payload = sseLine.slice(5).trim();
            if (payload) {
              output.write(payload + "\n");
            }
          }
        }
        return;
      }

      const trimmed = bodyText.trim();
      if (trimmed) {
        // Normalize onto a single JSON-RPC line per MCP stdio transport rules
        const parsed = JSON.parse(trimmed);
        output.write(JSON.stringify(parsed) + "\n");
      }
    } catch (err) {
      if (!isNotification) {
        output.write(
          JSON.stringify({
            jsonrpc: "2.0",
            id: msg?.id ?? null,
            error: {
              code: -32603,
              message: `Failed to reach ${endpoint}: ${err?.message || String(err)}`,
            },
          }) + "\n"
        );
      }
    }
  }

  return { close: () => rl.close() };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  startBridge();
}
