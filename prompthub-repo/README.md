# PromptHub

PromptHub is a starter repository for an internal Prompt Center of Excellence. It includes:

- Role-based prompt catalogs in YAML
- Sample JSON Schemas for prompt inputs and outputs
- A React frontend for browsing, filtering, and inspecting prompts
- An Express backend API for serving prompts and validating payloads
- A PostgreSQL schema for storing prompts, versions, tags, ratings, and usage analytics

## Repo structure

```text
prompthub-repo/
  prompts/
    pm/
    dev/
    qa/
    devops/
    chains/
  schemas/
  frontend/
  backend/
  docs/
```

## Quick start

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The backend serves prompt definitions from `../prompts` and schemas from `../schemas`.

## API overview

- `GET /api/prompts` list prompts with optional filters
- `GET /api/prompts/:id` fetch a single prompt
- `POST /api/prompts/validate` validate prompt input against schema
- `GET /api/catalog/summary` catalog metrics for dashboard cards

## Notes

This scaffold is intentionally lightweight so you can adapt it to your internal stack. It is suitable as a starting point for a GitHub repo and can be expanded with SSO, RBAC, ratings, prompt execution logs, and approval workflows.
