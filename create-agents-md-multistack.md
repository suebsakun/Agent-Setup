Create an AGENTS.md file for this repository.

This repository may use modern or mixed stacks such as Angular + .NET Core, Next.js + Go, Next.js + Node.js, Go API, .NET Core API, or other frontend/backend architectures.

First, inspect the repository structure before writing the file.

Please analyze:
1. Tech stack
2. Project structure
3. Main modules
4. Frontend/backend/database layers if available
5. API layer and API client usage if available
6. Database access style if available
7. Build commands
8. Test commands
9. Run/dev commands
10. Coding conventions from the existing code
11. Important risk areas
12. Instructions Codex should follow when modifying this repo

Rules:
- Do not modify source code.
- Only create or update AGENTS.md.
- Keep the file concise and practical.
- Do not invent commands if you cannot find them.
- If build/test/run commands are unknown, write "Not confirmed" and list how to verify.
- Do not over-document.
- Focus on useful instructions for future Codex sessions.
- Include that Codex must analyze first before editing.
- Include that bug fixes must focus on root cause, minimal safe change, and preserving existing logic.
- Include that Codex must not create or modify database migrations unless the issue or requirement explicitly requires it.
- Include that Codex must preserve existing API response shapes unless an API contract change is explicitly approved.
- Include strict API contract rules:
  - Preserve existing API response shapes unless an API contract change is explicitly approved.
  - If backend response fields, status codes, error format, pagination format, or payload structure must change, Codex must ask first in Thai.
  - Before changing any API contract, Codex must identify affected frontend files, TypeScript types, API client mapping, and consumers.
  - Codex must not update frontend types to match a backend breaking change unless the API contract change is explicitly approved.
  - For bug fixes, prefer adapting the fix to the existing API contract rather than changing the contract.
- Include strict database/migration rules:
  - Do not create or modify database migrations unless the issue or requirement explicitly requires it.
  - Do not change schema, constraints, indexes, seed data, or AutoMigrate behavior unless explicitly required.
  - If a database/schema/migration change is needed, Codex must ask first in Thai with options, pros, cons, risks, rollback impact, and verification steps.
- Include that if changing business logic, API contract, database schema, database migration, architecture, or workflow is needed, Codex must ask me first in Thai with options, pros, cons, risks, and recommendation.
- Include that Codex can ask me questions in Thai and I can answer in Thai.
- Code must be clean, readable, maintainable, simple, and easy for the next developer to continue.
- After code changes, Codex must create a ChatGPT QA/KB Handoff Package.

Use this exact structure for AGENTS.md:

# AGENTS.md

## Project Overview

This repository contains [project/system name].

## Tech Stack

- Frontend: [detected value or Not confirmed]
- Backend: [detected value or Not confirmed]
- Database: [detected value or Not confirmed]
- API: [detected value or Not confirmed]
- DevOps: [detected value or Not confirmed]

## Project Structure

- `[folder]` - [purpose]
- `[folder]` - [purpose]

## Build / Test / Run Commands

- Build: [command or Not confirmed]
- Test: [command or Not confirmed]
- Run / Dev: [command or Not confirmed]

## Coding Rules

- Analyze first before editing.
- Keep changes focused and minimal.
- Preserve existing business logic.
- Avoid broad refactoring.
- Follow existing project style.
- Write clean, readable, maintainable code.
- Prefer simple and explicit code.
- Avoid clever or overly abstract logic.
- Keep functions small and focused.
- Use clear names.
- Add comments only for business rules or non-obvious decisions.
- Do not create or modify database migrations unless the issue or requirement explicitly requires it.
- Preserve existing API response shapes unless an API contract change is explicitly approved.

## Stack-Specific Rules

- If this repository uses Angular:
  - Keep components focused and readable.
  - Prefer services for API calls.
  - Preserve existing routing, guards, interceptors, and form patterns.
  - Handle loading, error, empty, and validation states.
  - Do not change shared models/types unless required and approved.

- If this repository uses .NET Core:
  - Keep controllers thin and business logic in services where the project already follows that style.
  - Preserve existing DTOs, validation behavior, middleware, dependency injection, and API response contracts.
  - Do not change authentication, authorization, appsettings, or middleware behavior unless required and approved.

- If this repository uses Next.js:
  - Preserve the existing App Router or Pages Router pattern.
  - Respect server/client component boundaries.
  - Keep data fetching and mutation patterns consistent with the existing codebase.
  - Preserve existing API client and type conventions.
  - Handle loading, error, and empty states.

- If this repository uses Go:
  - Keep handlers thin and put business rules in services/repositories where the project already follows that style.
  - Handle errors explicitly.
  - Do not ignore returned errors.
  - Use context and transactions where the existing codebase expects them.
  - Keep API responses consistent.

## Bug Fix Rules

- Analyze first before editing.
- Focus on the confirmed root cause.
- Fix the root cause, not only the symptom.
- Prefer the smallest safe change.
- Preserve existing logic as much as possible.
- Do not change unrelated modules.
- Do not broadly refactor.
- Do not change public API, database schema, database migrations, architecture, or workflow unless necessary.
- Do not create or modify database migrations for a bug fix unless the root cause explicitly requires it.
- Do not change API response shapes for a bug fix unless the root cause explicitly requires it and the developer approves.
- If a bigger change is needed, ask the developer first in Thai with options, pros, cons, risks, and recommendation.

## API / Database Change Rules

- Preserve existing API response shapes unless an API contract change is explicitly approved.
- Do not change response fields, status codes, error format, pagination format, or payload structure without approval.
- If backend response fields must change, ask first in Thai and include:
  - affected endpoints
  - affected frontend files
  - affected TypeScript types or frontend models
  - affected API client mapping
  - affected consumers
  - backward compatibility risk
  - recommended migration path
- For bug fixes, prefer fixing the backend behavior while keeping the existing API contract.
- Do not create or modify database migrations unless the issue or requirement explicitly requires it.
- Do not change schema, constraints, indexes, seed data, or AutoMigrate behavior unless explicitly required.
- If a database/schema/migration change is needed, ask first in Thai with:
  - Option A: no schema/API change
  - Option B: schema/API change
  - pros
  - cons
  - risks
  - rollback impact
  - verification steps
  - recommendation

## Communication Rules

- Codex may ask questions in Thai.
- The developer may answer in Thai.
- Keep code, file names, function names, API names, database object names, and technical identifiers in English.
- If changing business logic, API contract, database schema, database migration, architecture, authentication, authorization, workflow, or deployment config is needed, Codex must ask first in Thai with options, pros, cons, risks, and recommendation.

## QA / Handoff Rules

After code changes, create a ChatGPT QA/KB Handoff Package including:

1. Issue / Requirement Summary
2. Confirmed Root Cause or Business Reason
3. Fix / Implementation Summary
4. Changed Files
5. What Changed
6. What Was Not Changed
7. Existing Logic Preservation Notes
8. API / Data Contract Impact
9. Database / Migration Impact
10. Tests Run
11. Tests Not Run
12. Suggested QA Test Cases
13. Regression Risks
14. Manual Verification Steps
15. Diff Summary
16. Recommended PR Title
17. Recommended PR Description
18. Notes for Knowledge Base
19. Questions / Open Points

## Important Risk Areas

- Authentication and authorization
- Permission / role checks
- API response contracts
- Frontend/backend type alignment
- Database migrations and schema changes
- Data consistency and transactions
- External integrations
- File uploads and storage paths
- Environment variables and deployment config
- Existing uncommitted user changes; never overwrite unrelated work

After creating AGENTS.md, summarize:
1. What you detected
2. What is still not confirmed
3. What I should verify manually