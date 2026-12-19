"""Pydantic request/response schemas for the House Price Prediction API."""
from __future__ import annotations

from pydantic import BaseModel, ConfigDict, Field


class HouseFeatures(BaseModel):
    """Single house observation matching the 10 training columns."""

    model_config = ConfigDict(populate_by_name=True)

    OverallQual: int = Field(ge=1, le=10, examples=[7])
    GrLivArea: int = Field(gt=0, le=20_000, examples=[1710])
    GarageArea: int = Field(ge=0, le=5_000, examples=[548])
    TotalBsmtSF: int = Field(ge=0, le=20_000, examples=[856])
    first_flr_sf: int = Field(alias="1stFlrSF", gt=0, le=20_000, examples=[856])
    FullBath: int = Field(ge=0, le=10, examples=[2])
    TotRmsAbvGrd: int = Field(ge=1, le=30, examples=[8])
    YearBuilt: int = Field(ge=1800, le=2030, examples=[2003])
    YearRemodAdd: int = Field(ge=1800, le=2030, examples=[2003])
    LotArea: int = Field(gt=0, le=500_000, examples=[8450])


class FeatureImportance(BaseModel):
    feature: str
    importance: float


class PredictionResponse(BaseModel):
    predicted_price: int = Field(description="Predicted sale price (USD)")
    range_low: int = Field(description="10th percentile estimate across trees (USD)")
    range_high: int = Field(description="90th percentile estimate across trees (USD)")
    model_version: str
    latency_ms: float
    feature_importances: list[FeatureImportance]
