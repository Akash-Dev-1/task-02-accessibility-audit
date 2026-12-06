# Task 02 — Accessibility Baseline & Repository Architecture Audit

**Audit target:** National Portal of India — https://www.india.gov.in/  
**Audit date:** 2026-12-06  
**Status:** Repository foundation prepared; live Lighthouse and keyboard evidence must be captured by the reviewer before submission.

## What this repository contains
- `client/` — accessible starter web client
- `server/` — small API service for the first vertical slice
- `docs/` — audit report, worksheet, architecture notes, evidence checklist
- `tests/` — server tests
- `README.md` — setup and architecture overview

## Important evidence note
Do not submit estimated Lighthouse scores or unverified accessibility defects as facts. The five rows in `docs/accessibility-audit.csv` are **verification tasks**, not confirmed failures. Run the checks in `docs/audit-report.md`, attach screenshots, and update each row with the observed result before submitting.

## Quick start
Requirements: Node.js 20+ and Python 3.11+.

### Client
```bash
cd client
npm install
npm run dev
```
Open the local URL printed by Vite.

### Server
```bash
cd server
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
API health check: http://127.0.0.1:8000/health

### Tests
```bash
cd server
pytest
```

## First vertical feature slice
The starter implements a simple **audit issue register**:
1. Client displays the audit issue register.
2. Client requests issues from the API.
3. Server returns a small sample dataset.
4. Tests verify the health endpoint and issue response.

## Before submitting
1. Complete the Lighthouse and keyboard-only checks in `docs/audit-report.md`.
2. Replace the verification rows in `docs/accessibility-audit.csv` with actual findings.
3. Add screenshots to `docs/evidence/`.
4. Update the report with actual severity, user impact, owner, and status.
5. Push the repository to your GitHub account and submit its public URL.
