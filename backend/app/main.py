from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.analyze import router as analyze_router
from app.killchain.router import router as killchain_router

app = FastAPI()

# 🔥 MUST BE BEFORE ROUTES
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080"],  # 👈 match your frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 🔥 Include routes AFTER middleware
app.include_router(analyze_router, prefix="/api")
app.include_router(killchain_router, prefix="/api")