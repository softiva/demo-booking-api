# Booking API guidelines (the same rules as CLAUDE.md, for other coding agents)
- Stack: TypeScript, NestJS (in-memory store for this demo)
- Run tests with `npm test`, lint with `npm run lint`
- Business logic lives in services, never in controllers
- Never change the response shape of an existing endpoint
- Every new endpoint gets a validated DTO and one e2e test
- Workflow for any feature: ask the planner for a plan and a design, wait for approval, build, run the code-reviewer, then run tests and lint before committing
- Commit one change at a time, with a message that says why
