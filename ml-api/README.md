# House Price Prediction ML API (Standalone)

Adapted from `D:\Project\Assignment\Day-47\house-prices-mlops` for lightweight deployment on Vercel without MLflow, Prometheus, or Grafana.

## Re-train & Export `.joblib`

```powershell
python train_export.py
```

Outputs:
- `models/house_price.joblib` — compressed `scikit-learn` pipeline (`SimpleImputer` + `RandomForestRegressor`)
- `models/model_metadata.json` — real test metrics (`MAE`, `RMSE`, `R²`), feature importances, and dataset ranges

## Run Locally

```powershell
uvicorn main:app --reload --port 8000
```

Endpoints:
- `GET /health` (alias: `/api/ml/health`)
- `GET /metadata` (alias: `/api/ml/metadata`)
- `POST /predict` (alias: `/api/ml/predict`)
