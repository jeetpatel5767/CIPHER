from fastapi import FastAPI
from app.routes.analyze import router as analyze_router

app = FastAPI(title="Threat Hunting AI")

# Include routes
app.include_router(analyze_router, prefix="/api")

@app.get("/")
def root():
    return {"message": "Threat Hunting AI Backend Running"}