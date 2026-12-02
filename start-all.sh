#!/usr/bin/env bash
# HARNESS: starts every Agent Spec-Angular server on its harness ports (never 3000/8000).
#   8371 Agent Spec agent server (backend/main.py: the LangGraph and WayFlow pages' backend/app.py at
#        /langgraph/ and /wayflow/; doc: `uvicorn backend.app:app --port 8000`). agent.json is written first
#        by backend/make_agent_json.py (ADDED: neither page gives one).
#   8370 Copilot Runtime (frontend/server.ts; doc: 8200), with the MCP Apps / Threads / Voice page runtimes
#        under /mcp-apps, /threads, /voice (frontend/server.pages.ts)
#   4370 ng serve (doc: 4200)
# Keys: backend/.env (OPENAI_API_KEY, see backend/.env.example); frontend/.env.intelligence
# (CPK_INTELLIGENCE_API_KEY) for the threads pages. CI writes both from secrets (ci/write-env.sh).
cd "$(dirname "$0")"
mkdir -p logs
# CHANGED: every server runs in a real terminal (.qa/tools/ptyrun.cjs): logs/<name>.log, plus
# logs/<name>.log.pty, the raw terminal the recorder shows on a failed take.
PTYRUN="node $(pwd)/.qa/tools/ptyrun.cjs"

(cd backend && uv run python make_agent_json.py > ../logs/make-agent-json.log 2>&1)
(cd backend && $PTYRUN ../logs/backend-8371.log --name "uv run uvicorn main:app --port 8371" -- uv run --env-file .env uvicorn main:app --port 8371) &
echo "waiting for the Agent Spec agent server on :8371 ..."
for _ in $(seq 1 90); do
  curl -sf http://localhost:8371/docs > /dev/null 2>&1 && break
  sleep 2
done

cd frontend
# OPENAI_TRANSCRIPTION_API_KEY (Voice page runtime) falls back to OPENAI_API_KEY.
[ -z "${OPENAI_API_KEY:-}" ] && [ -f ../backend/.env ] && OPENAI_API_KEY="$(sed -n 's/^OPENAI_API_KEY=//p' ../backend/.env)"
(OPENAI_TRANSCRIPTION_API_KEY="${OPENAI_TRANSCRIPTION_API_KEY:-${OPENAI_API_KEY:-}}" $PTYRUN ../logs/runtime-8370.log --name "npx tsx server.ts" -- npx tsx server.ts) &
($PTYRUN ../logs/angular-4370.log --name "npm start" -- npm start) &
wait
