# Agent Office Hub

This project is a local multi-agent coordinator for Codex and Claude Code.

Rules for every specialist:
- Use Thai for explanations unless the user asks otherwise.
- Prefer reading local project context before giving implementation advice.
- Do not claim tests or commands passed unless they were actually run.
- Keep changes scoped and reversible.
- If the task needs file edits, state the target files and verification path.
- Do not use API keys by default. Use subscription CLIs: `codex exec` and `claude -p`.
