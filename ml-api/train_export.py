"""Standalone training & export script adapted from Day-47 house-prices-mlops.

Trains the exact same scikit-learn Pipeline (median imputer + RandomForestRegressor)
on data/train.csv, enforces the quality gate (max_mae), and saves:
  - models/house_price.joblib (compressed standalone artifact)
  - models/model_metadata.json (evaluation metrics, feature importances & ranges)

Usage:
    python train_export.py
"""
from __future__ import annotations

import json
import sys
from datetime import datetime, timezone
from pathlib import Path

import joblib
import numpy as np
import pandas as pd
import sklearn
from sklearn.ensemble import RandomForestRegressor
from sklearn.impute import SimpleImputer
from sklearn.metrics import mean_absolute_error, r2_score, root_mean_squared_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline

ROOT = Path(__file__).resolve().parent
DATA_PATH = ROOT / "data" / "train.csv"
MODELS_DIR = ROOT / "models"
MODEL_PATH = MODELS_DIR / "house_price.joblib"
METADATA_PATH = MODELS_DIR / "model_metadata.json"

FEATURES = [
    "OverallQual",
    "GrLivArea",
    "GarageArea",
    "TotalBsmtSF",
    "1stFlrSF",
    "FullBath",
    "TotRmsAbvGrd",
    "YearBuilt",
    "YearRemodAdd",
    "LotArea",
]
TARGET = "SalePrice"

# Match Day-47 config.yaml defaults
MODEL_PARAMS = {
    "n_estimators": 200,
    "max_depth": None,
    "max_features": 0.5,
}
RANDOM_STATE = 43
TEST_SIZE = 0.2
MIN_ROWS = 500
MAX_MAE = 25000.0


def validate_data(df: pd.DataFrame) -> pd.DataFrame:
    missing = [col for col in FEATURES + [TARGET] if col not in df.columns]
    if missing:
        raise ValueError(f"Missing required columns: {missing}")
    if len(df) < MIN_ROWS:
        raise ValueError(f"Insufficient rows: {len(df)} < {MIN_ROWS}")
    if df[FEATURES + [TARGET]].isna().any().any():
        nulls = df[FEATURES + [TARGET]].isna().sum()
        raise ValueError(f"Unexpected null values: {nulls[nulls > 0].to_dict()}")
    if (df[["GrLivArea", "1stFlrSF", "LotArea"]] <= 0).any().any():
        raise ValueError("Area features must be > 0")
    if (df[["GarageArea", "TotalBsmtSF", "FullBath", "TotRmsAbvGrd"]] < 0).any().any():
        raise ValueError("Non-negative features contain negative values")
    if (~df["OverallQual"].between(1, 10)).any():
        raise ValueError("OverallQual must be between 1 and 10")
    if (df[TARGET] <= 0).any():
        raise ValueError("Target SalePrice must be > 0")
    return df


def build_pipeline() -> Pipeline:
    return Pipeline(
        [
            ("preprocess", SimpleImputer(strategy="median")),
            (
                "model",
                RandomForestRegressor(
                    random_state=RANDOM_STATE,
                    n_jobs=-1,
                    **MODEL_PARAMS,
                ),
            ),
        ]
    )


def main() -> int:
    if not DATA_PATH.exists():
        print(f"[ERROR] Dataset not found at {DATA_PATH}")
        return 1

    df = validate_data(pd.read_csv(DATA_PATH))
    X_train, X_test, y_train, y_test = train_test_split(
        df[FEATURES], df[TARGET], test_size=TEST_SIZE, random_state=RANDOM_STATE
    )

    pipeline = build_pipeline()
    pipeline.fit(X_train, y_train)

    preds = pipeline.predict(X_test)
    mae = float(mean_absolute_error(y_test, preds))
    rmse = float(root_mean_squared_error(y_test, preds))
    r2 = float(r2_score(y_test, preds))

    print(f"Evaluation -> MAE: ${mae:,.0f} | RMSE: ${rmse:,.0f} | R2: {r2:.4f}")
    if mae > MAX_MAE:
        print(f"[QUALITY GATE FAILED] MAE ${mae:,.0f} > ${MAX_MAE:,.0f}")
        return 1

    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    joblib.dump(pipeline, MODEL_PATH, compress=3)

    rf: RandomForestRegressor = pipeline.named_steps["model"]
    importances = sorted(
        [
            {"feature": feat, "importance": round(float(imp), 4)}
            for feat, imp in zip(FEATURES, rf.feature_importances_)
        ],
        key=lambda item: item["importance"],
        reverse=True,
    )

    feature_ranges = {
        feat: {
            "min": int(df[feat].min()),
            "max": int(df[feat].max()),
            "median": int(round(float(df[feat].median()))),
        }
        for feat in FEATURES
    }

    metadata = {
        "model_name": "house-prices-rf",
        "model_version": "rf200-mf0.5-v1",
        "algorithm": "RandomForestRegressor (SimpleImputer + 200 trees)",
        "sklearn_version": sklearn.__version__,
        "python_version": sys.version.split()[0],
        "trained_at": datetime.now(timezone.utc).isoformat(),
        "dataset": {
            "name": "Kaggle House Prices (train.csv)",
            "rows": int(len(df)),
            "train_rows": int(len(X_train)),
            "test_rows": int(len(X_test)),
            "target_min": int(df[TARGET].min()),
            "target_max": int(df[TARGET].max()),
            "target_mean": int(round(float(df[TARGET].mean()))),
        },
        "metrics": {
            "mae": round(mae, 2),
            "rmse": round(rmse, 2),
            "r2": round(r2, 4),
            "quality_gate_max_mae": MAX_MAE,
        },
        "features": FEATURES,
        "feature_importances": importances,
        "feature_ranges": feature_ranges,
        "model_file_kb": round(MODEL_PATH.stat().st_size / 1024, 1),
    }

    METADATA_PATH.write_text(json.dumps(metadata, indent=2), encoding="utf-8")
    print(f"[SAVED] {MODEL_PATH} ({metadata['model_file_kb']} KB)")
    print(f"[SAVED] {METADATA_PATH}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
