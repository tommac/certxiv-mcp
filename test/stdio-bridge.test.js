import assert from "node:assert/strict";
import http from "node:http";
import { PassThrough } from "node:stream";
import test from "node:test";
import { startBridge } from "../bin/certxiv-mcp.mjs";

test("certxiv-mcp stdio bridge forwards JSON-RPC requests, preserves Mcp-Session-Id, and suppresses notifications", async () => {
  const seenHeaders = [];
  const server = http.createServer(async (req, res) => {
    seenHeaders.push(req.headers);
    let body = "";
    for await (const chunk of req) body += chunk;
    const rpc = JSON.parse(body);

    if (rpc.method === "initialize") {
      res.writeHead(200, {
        "Content-Type": "application/json",
        "Mcp-Session-Id": "sess-test-123",
      });
      res.end(
        JSON.stringify({
          jsonrpc: "2.0",
          id: rpc.id,
          result: {
            protocolVersion: "2025-06-18",
            serverInfo: { name: "certxiv", version: "0.1.0" },
          },
        })
      );
      return;
    }

    if (rpc.method === "notifications/initialized") {
      res.writeHead(202);
      res.end();
      return;
    }

    if (rpc.method === "tools/list") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          jsonrpc: "2.0",
          id: rpc.id,
          result: { tools: [{ name: "search_papers", title: "Search certXiv articles" }] },
        })
      );
      return;
    }

    res.writeHead(400);
    res.end("unexpected");
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const input = new PassThrough();
  const output = new PassThrough();
  const lines = [];
  output.on("data", (chunk) => {
    for (const l of chunk.toString("utf8").split("\n").filter(Boolean)) {
      lines.push(JSON.parse(l));
    }
  });

  const bridge = startBridge({
    endpoint: `http://127.0.0.1:${port}/mcp`,
    input,
    output,
  });

  try {
    input.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }) + "\n");
    await new Promise((r) => setTimeout(r, 40));
    input.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
    await new Promise((r) => setTimeout(r, 40));
    input.write(JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list" }) + "\n");
    await new Promise((r) => setTimeout(r, 60));

    assert.equal(lines.length, 2);
    assert.equal(lines[0].id, 1);
    assert.equal(lines[0].result.serverInfo.name, "certxiv");
    assert.equal(lines[1].id, 2);
    assert.equal(lines[1].result.tools[0].name, "search_papers");
    assert.equal(seenHeaders[1]["mcp-session-id"], "sess-test-123");
    assert.equal(seenHeaders[2]["mcp-session-id"], "sess-test-123");
  } finally {
    bridge.close();
    await new Promise((resolve) => server.close(resolve));
  }
});
