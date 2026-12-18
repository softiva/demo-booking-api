# Steroids for Your Vibe Coding: the demo repo

This is the demo project from the video **Steroids for Your Vibe Coding: What Real Teams Do, and How to Give It to Your AI**.

- Video: [YouTube link]
- Written version: [blog post link]

It's a small NestJS booking API with the four pieces that make AI coding reliable: guidelines, a skill, two sub-agents and a workflow. The examples use Claude Code, but the ideas work with any coding agent. Only the file names change.

## What's inside

| Piece | File | What it does |
|---|---|---|
| Guidelines | [`CLAUDE.md`](CLAUDE.md) (and [`AGENTS.md`](AGENTS.md) for other tools) | What is always true: the stack, the test commands, where logic lives, what must never change. The AI reads it at the start of every session. |
| Skill | [`.claude/skills/add-endpoint/SKILL.md`](.claude/skills/add-endpoint/SKILL.md) | How we add an endpoint. Only the description loads up front; the steps load when the task matches. |
| Sub-agent | [`.claude/agents/planner.md`](.claude/agents/planner.md) | Reads the code and writes a plan and a design. It has no edit tools. |
| Sub-agent | [`.claude/agents/code-reviewer.md`](.claude/agents/code-reviewer.md) | Reads the diff and reports real problems. It doesn't edit files. |
| Workflow | in `CLAUDE.md` | Plan, design (you approve it), build, review, verify, commit. |

The API is kept tiny on purpose (an in-memory store, no database), so the AI setup stays the focus.

| Endpoint | What it does |
|---|---|
| `POST /bookings` | Create a booking |
| `GET /bookings/:id` | Read a booking |
| `PATCH /bookings/:id` | Change the start time |
| `DELETE /bookings/:id` | Cancel a booking (soft cancel: it stays, with status `cancelled`) |

## Run it

```bash
npm install
npm test        # unit and e2e tests
npm run lint    # type check
npm start       # http://localhost:3000
```

## Follow the video

The git history matches the video:

1. `Booking API: create and change a booking, with tests` is the starting point.
2. `Add AI setup: guidelines, add-endpoint skill, planner and reviewer sub-agents` adds the four pieces.
3. `Add soft-cancel endpoint so cancelled bookings keep their history` is the feature built in "the workflow, live".

To build the cancel endpoint yourself, check out the second commit and give your agent this task:

```text
Add a cancel-booking endpoint: DELETE /bookings/:id, which marks the booking as
cancelled instead of deleting it. Follow the project's workflow and tell me the
name of each step as you start it:
1. Plan: use the planner agent to read the code and write a short plan.
2. Design: show me the design (route, request, response, error cases) and wait
   for me to say "approved".
3. Build: make the change with the add-endpoint skill.
4. Review: use the code-reviewer agent on the changes.
5. Verify: run npm test and npm run lint, and fix anything that fails.
6. Commit: make one commit with a clear message.
```

```bash
git checkout -b try-it HEAD~2
```

## Make it yours

Don't rebuild this for every project. Keep your own guidelines, skills, agents and workflow in one common place, like a Git repository, so any new project and any AI tool can start from it.

If you'd rather skip the setup, [aicgen](https://aicgen.github.io/) generates these files for Claude Code, GitHub Copilot, Antigravity and Codex.

## License

MIT. Made by Lahiru at [Softiva](https://softiva.app/).
