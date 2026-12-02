# Agent Spec-Angular: CopilotKit Angular docs, tested with an Agent Spec agent

Doc QA harness for https://docs.copilotkit.ai/angular/agent-spec. Each sidebar page has a route that
holds the page's code as published (doc snippets verbatim) and a `<route>/demo` that runs it. Lines added
only to reach a page are marked `ADDED:` / `CHANGED:` / `HARNESS`. Open doc defects: [FINDINGS.md](FINDINGS.md).
Page list and status: [assignment.json](assignment.json).

## Layout

| Folder | What |
|---|---|
| `frontend/` | Angular 22 app (`ng serve` on 4370), Copilot Runtime `server.ts` (8370; MCP Apps / Threads / Voice runtimes under `/mcp-apps`, `/threads`, `/voice` from `server.pages.ts`), `doc-verbatim/` (snippets kept as published that don't build) |
| `backend/` | Agent Spec agent server `main.py` (8371): the LangGraph page's `backend/app.py` at `/langgraph/` and the WayFlow page's at `/wayflow/`; `make_agent_json.py` writes the `agent.json` both read |
| `autorecorder/` | Playwright recorder for the clips (`npm run record -- <page-id>`) |
| `doc-snapshot/` | Snapshot of the doc pages, sidebar and links (drift check: `npm run drift`) |

## Run it

1. `cp backend/.env.example backend/.env` and set `OPENAI_API_KEY`. For the threads pages put
   `CPK_INTELLIGENCE_API_KEY=...` in `frontend/.env.intelligence`.
2. `cd frontend && npm install`, `cd autorecorder && npm install`, `cd backend && uv sync`.
3. `bash start-all.sh` writes `backend/agent.json` and starts the agent server, the runtime and `ng serve`.
4. Open http://localhost:4370. Record one page: `npm run record -- <page-id>`.

Ports are never 3000 / 8000 so the harness can run beside other apps.
