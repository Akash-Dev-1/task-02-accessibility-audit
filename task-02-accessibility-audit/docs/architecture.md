# Architecture

## Repository boundaries

```text
task-02-accessibility-audit/
├── client/                 # Browser UI (Vite + vanilla JavaScript)
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── main.js
│       └── style.css
├── server/                 # HTTP API (FastAPI)
│   ├── app/
│   │   ├── __init__.py
│   │   └── main.py
│   ├── requirements.txt
│   └── tests/
│       └── test_main.py
├── docs/
│   ├── accessibility-audit.csv
│   ├── audit-report.md
│   ├── architecture.md
│   └── evidence/
└── README.md
```

## Responsibilities
- **Client:** renders the issue register, handles loading/error states, and keeps presentation separate from API data.
- **Server:** exposes read-only JSON endpoints and owns the sample issue data.
- **Docs:** stores the audit method, findings, evidence references, and setup notes.
- **Tests:** checks the API contract so later changes do not silently break the first feature.

## Data flow
1. Browser loads the client.
2. `client/src/main.js` requests `GET /api/issues`.
3. FastAPI returns JSON issue records.
4. Client renders each record as text using DOM text nodes (not HTML string injection).

## First vertical feature slice
The issue register is the first end-to-end slice. It demonstrates the browser-to-server boundary without introducing a database, authentication, or deployment complexity that the task does not require.

## Local setup
See the root `README.md` for separate client and server commands. The client currently uses a local development API URL (`http://127.0.0.1:8000`). For a production deployment, configure this through an environment variable and serve both components over HTTPS.

## Quality and accessibility principles
- Use semantic HTML and native controls.
- Keep visible keyboard focus.
- Associate labels with form controls.
- Provide meaningful page titles and document language.
- Avoid relying on colour alone to communicate status.
- Keep API data separate from presentation.
- Add automated tests for every new API behavior.

## Deliberate non-goals
This starter is not a production case-management system. It has no database, login, user permissions, or write endpoints. Those should be introduced only when requirements are defined.
