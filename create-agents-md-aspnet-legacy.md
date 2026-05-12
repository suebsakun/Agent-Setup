Create an AGENTS.md file for this repository.

This repository may be an ASP.NET / .NET Framework / WebForms / MVC legacy system.
First, inspect the repository structure before writing the file.

Please analyze:
1. Tech stack
2. Project structure
3. Main modules
4. WebForms / MVC / Web API layers if available
5. Database access style such as LINQ to SQL, Entity Framework, ADO.NET, DataTable/DataSet, stored procedures, or raw SQL
6. Build commands
7. Test commands
8. Run/debug commands
9. Coding conventions from the existing code
10. Important risk areas
11. Instructions Codex should follow when modifying this repo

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
- Include that Codex must not create or modify database migrations, SQL scripts, stored procedures, or schema changes unless the issue or requirement explicitly requires it.
- Include that Codex must preserve existing API response shapes, WebMethod responses, AJAX response shapes, DataTable/DataSet schemas, query result columns, and report datasets unless a contract/schema change is explicitly approved.
- Include strict API / data contract rules:
  - Preserve existing API, WebMethod, AJAX, DataTable/DataSet, GridView binding, and report dataset shapes unless a contract change is explicitly approved.
  - If response fields, status codes, error format, payload structure, query result columns, report dataset fields, or GridView-bound columns must change, Codex must ask first in Thai.
  - Before changing any contract, Codex must identify affected pages, controls, JavaScript hooks, reports, queries, stored procedures, and consumers.
  - For bug fixes, prefer adapting the fix to the existing contract rather than changing the contract.
- Include strict database rules:
  - Do not create or modify database migrations, schema, stored procedures, views, indexes, seed data, or SQL scripts unless explicitly required.
  - If a database/query/stored procedure/schema change is needed, Codex must ask first in Thai with options, pros, cons, risks, rollback impact, and verification steps.
- Include legacy ASP.NET rules:
  - Preserve existing page lifecycle behavior.
  - Be careful with Page_Load, IsPostBack, ViewState, Session, Request, Response, GridView, Repeater, UpdatePanel, MasterPage, user controls, and event handlers.
  - Do not move WebForms code-behind logic into a new architecture unless explicitly approved.
  - Do not modernize the project structure unless explicitly requested.
  - For bug fixes, prefer fixing the specific event handler, binding logic, validation, query, or service method related to the root cause.
  - Preserve existing .aspx markup IDs, server controls, CSS classes, and JavaScript hooks unless the issue requires changing them.
  - Do not change web.config, routing, authentication, authorization, app settings, connection strings, session settings, or deployment settings unless required and approved.
  - If database queries, stored procedures, LINQ to SQL, Entity Framework, ADO.NET, DataTable/DataSet logic, GridView binding, or reporting logic must change, ask first in Thai with risks and verification steps.
- Include that if changing business logic, API contract, data contract, database schema, stored procedure, architecture, workflow, page lifecycle, authentication, authorization, or web.config is needed, Codex must ask me first in Thai with options, pros, cons, risks, and recommendation.
- Include that Codex can ask me questions in Thai and I can answer in Thai.
- Code must be clean, readable, maintainable, simple, and easy for the next developer to continue.
- After code changes, Codex must create a ChatGPT QA/KB Handoff Package.

Use this exact structure for AGENTS.md:

# AGENTS.md

## Project Overview

This repository contains [project/system name].

## Tech Stack

- Framework: [detected value or Not confirmed]
- Frontend/UI: [detected value or Not confirmed]
- Backend: [detected value or Not confirmed]
- Database: [detected value or Not confirmed]
- Data Access: [detected value or Not confirmed]
- Reporting: [detected value or Not confirmed]
- DevOps / Deployment: [detected value or Not confirmed]

## Project Structure

- `[folder]` - [purpose]
- `[folder]` - [purpose]

## Build / Test / Run Commands

- Build: [command or Not confirmed]
- Test: [command or Not confirmed]
- Run / Debug: [command or Not confirmed]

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
- Do not modernize legacy code unless explicitly requested.
- Do not create new architecture layers unless explicitly approved.
- Do not change database schema, SQL scripts, stored procedures, views, or migrations unless the issue or requirement explicitly requires it.
- Preserve existing API, WebMethod, AJAX, DataTable/DataSet, GridView binding, and report dataset shapes unless a contract change is explicitly approved.

## Legacy ASP.NET Rules

- Preserve existing page lifecycle behavior.
- Be careful with `Page_Load`, `IsPostBack`, `ViewState`, `Session`, `Request`, `Response`, `GridView`, `Repeater`, `UpdatePanel`, `MasterPage`, user controls, and event handlers.
- Do not move WebForms code-behind logic into a new architecture unless explicitly approved.
- Do not modernize the project structure unless explicitly requested.
- For bug fixes, prefer fixing the specific event handler, binding logic, validation, query, or service method related to the root cause.
- Preserve existing `.aspx` markup IDs, server controls, CSS classes, JavaScript hooks, and client-side selectors unless the issue requires changing them.
- Do not change `web.config`, routing, authentication, authorization, app settings, connection strings, session settings, or deployment settings unless required and approved.
- If page lifecycle behavior must change, ask first in Thai with:
  - affected pages
  - affected events
  - affected controls
  - risks
  - verification steps
  - recommendation

## Bug Fix Rules

- Analyze first before editing.
- Focus on the confirmed root cause.
- Fix the root cause, not only the symptom.
- Prefer the smallest safe change.
- Preserve existing logic as much as possible.
- Do not change unrelated modules.
- Do not broadly refactor.
- Do not modernize code during bug fixes unless explicitly approved.
- Do not change public API, WebMethod response, AJAX response, DataTable/DataSet schema, GridView binding shape, report dataset, database schema, stored procedure, architecture, page lifecycle, or workflow unless necessary.
- Do not create or modify database scripts, stored procedures, views, indexes, or schema for a bug fix unless the root cause explicitly requires it.
- If a bigger change is needed, ask the developer first in Thai with options, pros, cons, risks, and recommendation.

## API / Data Contract Rules

- Preserve existing API response shapes unless an API contract change is explicitly approved.
- Preserve existing WebMethod, ASMX/WCF, MVC/Web API, AJAX, DataTable/DataSet, GridView binding, and report dataset shapes unless explicitly approved.
- Do not change response fields, status codes, error format, payload structure, query result columns, DataTable columns, or report dataset fields without approval.
- If a backend response or data shape must change, ask first in Thai and include:
  - affected endpoints or methods
  - affected pages
  - affected `.aspx` controls
  - affected JavaScript hooks
  - affected DataTable/DataSet schemas
  - affected reports
  - affected queries/stored procedures
  - backward compatibility risk
  - verification steps
  - recommendation
- For bug fixes, prefer fixing the behavior while keeping the existing contract.

## Database / Query Rules

- Do not create or modify database schema, migrations, SQL scripts, stored procedures, views, indexes, seed data, or report datasets unless the issue or requirement explicitly requires it.
- Do not change LINQ to SQL, Entity Framework, ADO.NET, DataTable/DataSet, or raw SQL behavior unless needed for the confirmed root cause or approved requirement.
- If a database/query/stored procedure/schema/report dataset change is needed, ask first in Thai with:
  - Option A: no database/schema/contract change
  - Option B: database/schema/contract change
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
- If changing business logic, API contract, data contract, database schema, stored procedure, architecture, page lifecycle, authentication, authorization, workflow, or deployment config is needed, Codex must ask first in Thai with options, pros, cons, risks, and recommendation.

## QA / Handoff Rules

After code changes, create a ChatGPT QA/KB Handoff Package including:

1. Issue / Requirement Summary
2. Confirmed Root Cause or Business Reason
3. Fix / Implementation Summary
4. Changed Files
5. What Changed
6. What Was Not Changed
7. Existing Logic Preservation Notes
8. Page Lifecycle / WebForms Impact
9. API / Data Contract Impact
10. Database / Query Impact
11. Tests Run
12. Tests Not Run
13. Suggested QA Test Cases
14. Regression Risks
15. Manual Verification Steps
16. Diff Summary
17. Recommended PR Title
18. Recommended PR Description
19. Notes for Knowledge Base
20. Questions / Open Points

## Important Risk Areas

- Page lifecycle behavior
- `Page_Load` and `IsPostBack`
- `ViewState` and `Session`
- GridView / Repeater / UpdatePanel data binding
- MasterPage and user controls
- `.aspx` server control IDs and JavaScript hooks
- Authentication and authorization
- `web.config`, app settings, connection strings, and deployment config
- LINQ to SQL / Entity Framework / ADO.NET queries
- Stored procedures, views, SQL scripts, and report datasets
- DataTable/DataSet schemas
- API / WebMethod / AJAX response shapes
- ReportViewer or reporting components
- Existing uncommitted user changes; never overwrite unrelated work

After creating AGENTS.md, summarize:
1. What you detected
2. What is still not confirmed
3. What I should verify manually