# Agent Office Hub

Local multi-agent hub for the ChatGPT Projects you already have. It turns each Project role into a specialist agent and can run through local subscription CLIs instead of API keys.

## What This Is

- A separate folder from the old `agent-office`
- No `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` required
- Uses Codex Skills generated from your existing Project instruction files
- Runs in two modes:
  - `mock`: safe demo mode, no model calls
  - `cli`: real agent calls through `codex exec` and `claude -p`

## Agents

- Supervisor Agent
- Database Specialist
- Financial ERP Specialist
- Legacy Modernization V5
- Full-Stack Programming Coach
- Legacy Modernization Architect
- Legacy Modernization V3
- Legacy Modernization V4
- ERP Consultant
- D365 ERP Specialist
- Senior Dev Assistant
- Senior System Analyst
- Debugger Specialist

## Setup

```bash
cd /Users/mouse/Downloads/agent-office-hub
npm install
cp .env.example .env
```

The default `.env` uses `AGENT_OFFICE_MODE=mock`, so you can run it immediately.

## Run The Office UI

```bash
npm run server
```

Open:

```text
http://localhost:3123
```

## Run From Terminal

```bash
npm run dev -- "วิเคราะห์ legacy ERP แล้วทำ migration plan ไป D365 พร้อม database risk"
```

## Run Real Codex / Claude Agents

The recommended no-API setup is Codex-only with local skills. First make sure Codex CLI is logged in with your subscription:

```bash
codex --version
```

Then edit `.env`:

```text
AGENT_OFFICE_MODE=cli
AGENT_OFFICE_WORKSPACE=/path/to/your/real/project
```

Run again:

```bash
npm run server
```

The hub tells Codex which installed skill to use for each role, for example `database-specialist`, `d365-erp-specialist`, or `debugger-specialist`. It does not require `OPENAI_API_KEY` or `ANTHROPIC_API_KEY`.

## Force One Provider

Use only Codex:

```text
AGENT_OFFICE_FORCE_PROVIDER=codex
```

Use only Claude Code:

```text
AGENT_OFFICE_FORCE_PROVIDER=claude
```

## Direct A Role

Mention a role with `@role_key` in the task:

```text
@database_specialist ตรวจ schema และ index ของระบบ inventory
@debugger_specialist ช่วยวิเคราะห์ error log นี้
```

Role keys are in `config/agents.json`.

## Installed Skills

The role skills are installed under:

```text
/Users/mouse/.codex/skills
```

Each skill has a concise `SKILL.md` and points to the original instruction/reference files in `/Users/mouse/Downloads`.
