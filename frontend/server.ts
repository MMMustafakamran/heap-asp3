/**
 * ADDED: Copilot Runtime for this harness. The Angular quickstart's backend step is only a callout
 * ("Configure Copilot Runtime to register this backend as the `default` agent"); the linked Copilot
 * Runtime guide shows a Next.js route and sends Node users back to the quickstart (FINDINGS.md #1).
 * Shape: the Node listener from @copilotkit/runtime/v2/node, with an HttpAgent pointed at the Agent Spec
 * agent server in ../backend (the LangGraph page's backend/app.py, mounted at /langgraph/ by main.py).
 * Ports: runtime 8370 (doc: 8200), agent 8371 (doc: 8000). Override with PORT / AGENT_URL (the LangGraph
 * page's troubleshooting names AGENT_URL).
 * `support` resolves to the same agent so doc snippets with agentId="support" run verbatim.
 */
// quickstart : copilot runtime
import { createServer } from "node:http";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { HttpAgent } from "@ag-ui/client";
import { pageListeners } from "./server.pages"; // CHANGED: MCP Apps / Threads / Voice runtimes under path prefixes

const agentUrl =
  process.env["AGENT_URL"] ?? "http://localhost:8371/langgraph/"; // CHANGED: Agent Spec agent server, port 8371 (doc: 8000)

// quickstart : copilot runtime start
const runtime = new CopilotRuntime({
  agents: {
    // quickstart : connect selected agent backend
    default: new HttpAgent({ url: agentUrl }),
    // chat ui : support agent
    support: new HttpAgent({ url: agentUrl }),
    // CHANGED: the Headless Interrupts page injects "ticketing", which no page registers and no page gives a
    // backend for; it resolves to the same Agent Spec agent.
    ticketing: new HttpAgent({ url: agentUrl }),
    // CHANGED: the LangGraph and WayFlow pages' own backend/app.py (backend/main.py on 8371).
    langgraph: new HttpAgent({ url: "http://localhost:8371/langgraph/" }),
    wayflow: new HttpAgent({ url: "http://localhost:8371/wayflow/" }),
  },
  // a2ui : enable a2ui middleware start
  a2ui: {},
  // a2ui : enable a2ui middleware end
});
// quickstart : copilot runtime end

const port = Number(process.env["PORT"] ?? 8370); // CHANGED: runtime port 8370 (doc uses 8200; workspace port plan)

// quickstart : create copilot node listener start
const copilotListener = createCopilotNodeListener({
  runtime,
  basePath: "/api/copilotkit",
  cors: true,
});
// CHANGED: /mcp-apps/*, /threads/* and /voice/* go to the page runtimes in server.pages.ts.
createServer((req, res) => {
  for (const [prefix, listener] of Object.entries(pageListeners)) {
    if (req.url?.startsWith(`/${prefix}/`)) {
      req.url = req.url.slice(prefix.length + 1);
      listener(req, res);
      return;
    }
  }
  copilotListener(req, res);
}).listen(port, () => {
  console.log(
    `Copilot Runtime listening at http://localhost:${port}/api/copilotkit`,
  );
  console.log(`Agent Spec agent: ${agentUrl}`);
  console.log(`Page runtimes: ${Object.keys(pageListeners).map((p) => `/${p}/api/copilotkit`).join(", ")}`);
});
// quickstart : create copilot node listener end
