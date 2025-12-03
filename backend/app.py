from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse, HTMLResponse
import pathlib
import os
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# include API routes before mounting frontend static files so POST requests to /auth/* reach FastAPI routes
from backend.auth import router as auth_router
app.include_router(auth_router)

# CORS: allow frontend dev servers (read FRONTEND_URL from .env or allow common dev ports)
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL, "http://localhost:5173", "http://localhost:3000", "http://localhost:8000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve built frontend if present
FRONTEND_DIST = pathlib.Path(__file__).resolve().parent.parent / "frontend" / "dist"

if FRONTEND_DIST.exists():
    app.mount("/", StaticFiles(directory=str(FRONTEND_DIST), html=True), name="frontend")
else:
    @app.get("/", response_class=JSONResponse)
    def home():
        return {"msg": "Backend running! (frontend not built - run `npm run build` in frontend)"}