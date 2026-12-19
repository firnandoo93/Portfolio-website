"""Lean FastAPI inference service for the standalone house_price.joblib model.

Adapted from Day-47 house-prices-mlops without MLflow, Prometheus, or Grafana
so it can deploy cleanly to Vercel Python Functions / Vercel Services.
"""
from __future__ import annotations

import json
import os
import time
from contextlib import asynccontextmanager
from pathlib import Path

import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from schemas import HouseFeatures, PredictionResponse

ROOT = Path(__file__).resolve().parent
MODEL_PATH = ROOT / "models" / "house_price.joblib"
METADATA_PATH = ROOT / "models" / "model_metadata.json"

_state: dict = {
    "model": None,
    "metadata": None,
    "error": None,
}


def load_artifacts() -> None:
    try:
        if not MODEL_PATH.exists():
            raise FileNotFoundError(
                f"Model file not found: {MODEL_PATH}. Run `python train_export.py` first."
            )
        _state["model"] = joblib.load(MODEL_PATH)
        _state["metadata"] = (
            json.loads(METADATA_PATH.read_text(encoding="utf-8"))
            if METADATA_PATH.exists()
            else {}
        )
        _state["error"] = None
    except Exception as err:  # noqa: BLE001
        _state["model"] = None
        _state["metadata"] = None
        _state["error"] = f"{err.__class__.__name__}: {err}"


@asynccontextmanager
async def lifespan(app: FastAPI):
    load_artifacts()
    yield


app = FastAPI(
    title="House Price Prediction API",
    description="Standalone scikit-learn inference API for Firnando's portfolio demo.",
    version="1.0.0",
    lifespan=lifespan,
)

allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "ALLOWED_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000"
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


def _health_payload() -> dict:
    meta = _state["metadata"] or {}
    return {
        "status": "ok" if _state["model"] is not None else "unavailable",
        "model_version": meta.get("model_version"),
        "algorithm": meta.get("algorithm"),
        "error": _state["error"],
    }


def _run_prediction(features: HouseFeatures) -> PredictionResponse:
    pipeline = _state["model"]
    meta = _state["metadata"] or {}
    if pipeline is None:
        raise HTTPException(
            status_code=503,
            detail=f"Model not loaded: {_state['error'] or 'unknown error'}",
        )

    start = time.perf_counter()
    try:
        payload = features.model_dump(by_alias=True)
        feature_order = meta.get("features") or list(payload.keys())
        frame = pd.DataFrame([{k: payload[k] for k in feature_order}])

        predicted = float(pipeline.predict(frame)[0])

        # Compute real prediction spread across all RandomForest trees (10th–90th pct)
        imputed = pipeline.named_steps["preprocess"].transform(frame)
        rf = pipeline.named_steps["model"]
        tree_preds = np.array([tree.predict(imputed)[0] for tree in rf.estimators_])
        range_low = float(np.percentile(tree_preds, 10))
        range_high = float(np.percentile(tree_preds, 90))
    except Exception as err:  # noqa: BLE001
        raise HTTPException(
            status_code=500, detail=f"Prediction failed: {err.__class__.__name__}"
        ) from None

    latency_ms = round((time.perf_counter() - start) * 1000, 2)
    return PredictionResponse(
        predicted_price=round(predicted),
        range_low=round(range_low),
        range_high=round(range_high),
        model_version=meta.get("model_version", "unknown"),
        latency_ms=latency_ms,
        feature_importances=meta.get("feature_importances", [])[:6],
    )


@app.get("/")
def root():
    return {
        "message": "House Price Prediction API",
        "docs": "/docs",
        "health": "/health",
        "predict": "/predict",
    }


@app.get("/health")
@app.get("/api/ml/health")
def health():
    return _health_payload()


@app.get("/metadata")
@app.get("/api/ml/metadata")
def metadata():
    if _state["metadata"] is None:
        raise HTTPException(status_code=503, detail="Model metadata unavailable")
    return _state["metadata"]


@app.post("/predict", response_model=PredictionResponse)
@app.post("/api/ml/predict", response_model=PredictionResponse)
def predict(features: HouseFeatures):
    return _run_prediction(features)
