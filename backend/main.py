# CHANGED: not from the docs. One process on :8371 that serves the Agent Spec pages' agents, one path
# per page (frontend/server.ts points the Copilot Runtime's agents at these paths):
#   /langgraph/   LangGraph page's backend/app.py (runtime="langgraph", agent.json)
#   /wayflow/     WayFlow page's backend/app.py (runtime="wayflow", agent.json)
# No Angular guide page shows an Agent Spec backend of its own, so every guide page's runtime agent is the
# LangGraph page's agent (/langgraph/): what a reader following this section has running.
# Start (from backend/): uv run python make_agent_json.py && uv run --env-file .env uvicorn main:app --port 8371
import importlib.util
from pathlib import Path

from fastapi import FastAPI


def load(rel: str):
    spec = importlib.util.spec_from_file_location(rel.replace("/", "_").removesuffix(".py"), Path(__file__).parent / rel)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


app = FastAPI(title="HARNESS: Agent Spec page agents")
app.mount("/langgraph", load("page_langgraph/app.py").app)
app.mount("/wayflow", load("page_wayflow/app.py").app)
