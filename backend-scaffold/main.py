from fastapi import FastAPI, Form, UploadFile, File

app = FastAPI(
    title="Dex Extraction Service",
    description=(
        "Structural scaffold for the stateless Dex extraction API. The service "
        "stores nothing: contacts live on the device in SwiftData and sync "
        "through the user's private CloudKit container."
    ),
)


@app.post("/capture/audio")
async def capture_audio(
    file: UploadFile = File(...),
    location_context: str | None = Form(None),
    known_contacts: str = Form("{}"),
):
    """Send the voice note straight to Gemini with the known-contact UUID map,
    return a schema-validated ContactExtraction JSON payload, and delete the
    temporary audio (local and remote) before responding."""
    pass


@app.get("/health")
async def health():
    """Liveness check. The service holds no database or user state."""
    return {"status": "ok"}
