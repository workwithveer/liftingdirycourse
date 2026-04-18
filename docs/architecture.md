# Project Architecture

## Database

- **ORM:** [Drizzle ORM](https://orm.drizzle.team/docs/get-started/neon-new)
- **Host:** [Neon](https://console.neon.tech/app/org-cold-mode-48641747/projects)
- **MCP Server:** [Neon MCP](https://neon.com/docs/ai/neon-mcp-server)

Drizzle handles schema definitions, migrations, and seeds. Config lives in `drizzle.config.ts`.

## Authentication

- **Provider:** [Clerk](https://clerk.com/docs/nextjs/getting-started/quickstart)
- **Dashboard:** https://dashboard.clerk.com/
- **REST API:** https://clerk.com/docs/references/api/rest-api
- **SDK:** https://clerk.com/docs/references/sdks/overview

## Frontend

- **Framework:** Next.js (App Router, server-side rendering)
- **UI Library:** React
- **Styling:** Tailwind CSS
- **Language:** TypeScript

## Tooling

| Tool | Purpose |
|---|---|
| ESLint | Code quality |
| Prettier | Code formatting |
| Commitlint | Commit message standards |
| Husky | Pre-commit hooks |
