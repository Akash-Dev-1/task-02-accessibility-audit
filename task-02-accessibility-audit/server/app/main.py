from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Accessibility Audit API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173"],
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"],
)

SAMPLE_ISSUES = [
    {
        "id": "AUD-01",
        "title": "Keyboard navigation check",
        "description": "Verify keyboard access to the important navigation and search controls.",
        "status": "Needs verification",
    },
    {
        "id": "AUD-02",
        "title": "Visible focus check",
        "description": "Verify that the active keyboard focus is visually distinguishable.",
        "status": "Needs verification",
    },
    {
        "id": "AUD-03",
        "title": "Search accessible name check",
        "description": "Inspect the computed accessible name of the search input.",
        "status": "Needs verification",
    },
]


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/api/issues")
def get_issues():
    return SAMPLE_ISSUES
