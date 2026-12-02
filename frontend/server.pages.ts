/**
 * HARNESS (whole file): extra Copilot Runtimes for pages whose runtime side the Angular page itself
 * never shows. server.ts (port 8370) serves each under its own path prefix, so the other pages keep the
 * plain quickstart runtime. Same Agent Spec agent (the LangGraph page's, 8371/langgraph/) behind each.
 *   /mcp-apps  MCP Apps: `mcpApps.servers` from the Copilot Runtime guide
 *              (docs.copilotkit.ai/angular/agent-spec/backend/copilot-runtime). The MCP Apps page never
 *              names an MCP app server; the public Excalidraw MCP app server is used (override MCP_SERVER_URL).
 *   /threads   Threads (Threads Drawer, Headless Threads): CopilotKit Intelligence with CPK_INTELLIGENCE_API_KEY
 *              (env; locally from the gitignored frontend/.env.intelligence). Neither page shows runtime code.
 *   /voice     Voice: transcriptionService from the "Voice backend setup" link (the React voice page),
 *              moved to this Node runtime as is (transcription-service.ts). Needs OPENAI_TRANSCRIPTION_API_KEY.
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import { HttpAgent } from "@ag-ui/client";
import { CopilotKitIntelligence, CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { createTranscriptionService } from "./transcription-service";

try {
  process.loadEnvFile(".env.intelligence"); // HARNESS: local key file (gitignored); CI passes the env var
} catch {}

const agentUrl = process.env["AGENT_URL"] ?? "http://localhost:8371/langgraph/";
const agent = () => new HttpAgent({ url: agentUrl });

type Listener = (req: IncomingMessage, res: ServerResponse) => void;
const listen = (runtime: CopilotRuntime): Listener =>
  createCopilotNodeListener({ runtime, basePath: "/api/copilotkit", cors: true }) as Listener;

export const pageListeners: Record<string, Listener> = {};

// MCP Apps (Copilot Runtime guide's mcpApps block; server URL is HARNESS)
pageListeners["mcp-apps"] = listen(
  new CopilotRuntime({
    agents: { default: agent() },
    mcpApps: {
      servers: [
        { type: "http", url: process.env["MCP_SERVER_URL"] || "https://mcp.excalidraw.com/mcp", serverId: "excalidraw" },
      ],
    },
  }),
);

// Threads (Intelligence)
if (process.env["CPK_INTELLIGENCE_API_KEY"]) {
  pageListeners["threads"] = listen(
    new CopilotRuntime({
      agents: { default: agent(), support: agent() }, // threads pages use agentId="support"
      intelligence: new CopilotKitIntelligence({ apiKey: process.env["CPK_INTELLIGENCE_API_KEY"]! }),
      identifyUser: async () => ({ id: "agent-spec-angular-qa-user", name: "Agent Spec Angular QA" }), // HARNESS: no auth, one fixed QA user
    }),
  );
} else {
  console.warn("CPK_INTELLIGENCE_API_KEY is not set; threads runtime (/threads) not started");
}

// Voice (transcriptionService)
pageListeners["voice"] = listen(
  new CopilotRuntime({
    agents: { default: agent() },
    transcriptionService: createTranscriptionService(),
  }),
);
