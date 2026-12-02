#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the Agent Spec agent will fail"
# backend/.env: the Agent Spec config's OpenAiCompatibleConfig reads OPENAI_API_KEY (start-all.sh: uv run --env-file .env).
umask 077
printf 'OPENAI_API_KEY=%s\n' "${OPENAI_API_KEY:-}" > backend/.env
# frontend/.env.intelligence: Threads Drawer / Headless Threads runtime (frontend/server.pages.ts).
if [ -n "${CPK_INTELLIGENCE_API_KEY:-}" ]; then
  printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "$CPK_INTELLIGENCE_API_KEY" > frontend/.env.intelligence
else
  echo "::warning::secret CPK_INTELLIGENCE_API_KEY is not set; the threads pages will show the locked state"
fi
