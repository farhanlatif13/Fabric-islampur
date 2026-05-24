"""Fabricloop AI Service — Visual search and fabric cataloging."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Fabricloop AI Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/healthz")
async def health():
    return {"status": "ok", "service": "ai-service"}


@app.post("/api/v1/visual-search")
async def visual_search():
    return {"results": [], "message": "Visual search — implementation pending"}


@app.post("/api/v1/catalog")
async def catalog_image():
    return {
        "fabric_type": None,
        "color": None,
        "pattern": None,
        "message": "AI cataloging — implementation pending",
    }


@app.post("/api/v1/price-suggestion")
async def price_suggestion(gsm: int = 0, fabric_type: str = ""):
    suggested = round(gsm * 1.5) if gsm else 0
    return {
        "suggested_price": suggested,
        "range": {"min": round(gsm * 1.2), "max": round(gsm * 1.8)},
        "fabric_type": fabric_type,
    }
