"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "../ui/SectionHeading";

interface FeatureImportance {
  feature: string;
  importance: number;
}

interface PredictionResult {
  predicted_price: number;
  range_low: number;
  range_high: number;
  model_version: string;
  latency_ms: number;
  feature_importances: FeatureImportance[];
}

interface FormValues {
  OverallQual: number;
  GrLivArea: number;
  GarageArea: number;
  TotalBsmtSF: number;
  "1stFlrSF": number;
  FullBath: number;
  TotRmsAbvGrd: number;
  YearBuilt: number;
  YearRemodAdd: number;
  LotArea: number;
}

const DEFAULT_VALUES: FormValues = {
  OverallQual: 7,
  GrLivArea: 1710,
  GarageArea: 548,
  TotalBsmtSF: 856,
  "1stFlrSF": 856,
  FullBath: 2,
  TotRmsAbvGrd: 8,
  YearBuilt: 2003,
  YearRemodAdd: 2003,
  LotArea: 8450,
};

const MEDIAN_VALUES: FormValues = {
  OverallQual: 6,
  GrLivArea: 1464,
  GarageArea: 480,
  TotalBsmtSF: 992,
  "1stFlrSF": 1087,
  FullBath: 2,
  TotRmsAbvGrd: 6,
  YearBuilt: 1973,
  YearRemodAdd: 1994,
  LotArea: 9478,
};

// Real importances exported from ml-api/models/model_metadata.json
const BASE_IMPORTANCES: FeatureImportance[] = [
  { feature: "OverallQual", importance: 0.3813 },
  { feature: "GrLivArea", importance: 0.1624 },
  { feature: "YearBuilt", importance: 0.0978 },
  { feature: "TotalBsmtSF", importance: 0.0931 },
  { feature: "GarageArea", importance: 0.0795 },
  { feature: "1stFlrSF", importance: 0.0521 },
];

const FEATURE_LABELS: Record<string, string> = {
  OverallQual: "Overall Quality",
  GrLivArea: "Living Area (sq ft)",
  YearBuilt: "Year Built",
  TotalBsmtSF: "Basement Area",
  GarageArea: "Garage Area",
  "1stFlrSF": "1st Floor Area",
};

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function formatCompactUsd(amount: number): string {
  return `$${Math.round(amount / 1000)}k`;
}

function getValidationMessage(v: FormValues): string | null {
  if (v.OverallQual < 1 || v.OverallQual > 10)
    return "Overall Quality must be between 1 and 10.";
  if (v.GrLivArea <= 0 || v.GrLivArea > 20000)
    return "Living Area must be between 1 and 20,000 sq ft.";
  if (v["1stFlrSF"] <= 0 || v["1stFlrSF"] > 20000)
    return "1st Floor Area must be between 1 and 20,000 sq ft.";
  if (v.TotalBsmtSF < 0 || v.TotalBsmtSF > 20000)
    return "Basement Area must be between 0 and 20,000 sq ft.";
  if (v.GarageArea < 0 || v.GarageArea > 5000)
    return "Garage Area must be between 0 and 5,000 sq ft.";
  if (v.LotArea <= 0 || v.LotArea > 500000)
    return "Lot Area must be between 1 and 500,000 sq ft.";
  if (v.TotRmsAbvGrd < 1 || v.TotRmsAbvGrd > 30)
    return "Total Rooms must be between 1 and 30.";
  if (v.YearBuilt < 1800 || v.YearBuilt > 2030)
    return "Year Built must be between 1800 and 2030.";
  if (v.YearRemodAdd < 1800 || v.YearRemodAdd > 2030)
    return "Year Remodeled must be between 1800 and 2030.";
  return null;
}

const DEBOUNCE_MS = 250;

export function HousePriceDemoSection() {
  const [values, setValues] = useState<FormValues>(DEFAULT_VALUES);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const isFirstRunRef = useRef(true);

  const validationError = getValidationMessage(values);

  useEffect(() => {
    if (validationError) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const delay = isFirstRunRef.current ? 0 : DEBOUNCE_MS;
    isFirstRunRef.current = false;

    const timerId = window.setTimeout(async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/ml/predict", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
          signal: controller.signal,
        });

        const payload = await response.json().catch(() => null);
        if (!response.ok) {
          const message =
            typeof payload?.detail === "string"
              ? payload.detail
              : "Unable to generate prediction. Please check your input values.";
          throw new Error(message);
        }

        setResult(payload as PredictionResult);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to reach the prediction service."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, delay);

    return () => {
      window.clearTimeout(timerId);
      controller.abort();
    };
  }, [values, validationError]);

  function updateField<K extends keyof FormValues>(key: K, raw: string) {
    const parsed = Number.parseInt(raw, 10);
    setValues((prev) => ({
      ...prev,
      [key]: Number.isNaN(parsed) ? 0 : parsed,
    }));
  }

  const displayedImportances = result?.feature_importances.length
    ? result.feature_importances
    : BASE_IMPORTANCES;

  return (
    <section
      id="demos"
      className="snap-section relative bg-transparent py-10 sm:py-12 lg:flex lg:min-h-[calc(100dvh-4rem)] lg:flex-col lg:justify-center lg:py-8"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive Demo"
          title="Interactive Demo"
          className="mb-5 sm:mb-6"
        />

        <div className="overflow-hidden rounded-2xl border border-border bg-surface-primary shadow-sm">
          {/* Card Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary-strong"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 10.5 12 3l9 7.5" />
                  <path d="M5 9.5V20h14V9.5" />
                  <path d="M9 20v-6h6v6" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-content-primary sm:text-lg">
                  House Price Valuation Model
                </h3>
                <p className="text-xs text-content-secondary">
                  Kaggle House Prices · 1,460 records · MAE $20,812 · R² 0.77
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-success-border bg-success-bg px-3 py-1 font-mono text-xs font-semibold text-success-text">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400"
              />
              FastAPI + scikit-learn
            </span>
          </div>

          {/* 2-Column Interactive Workspace */}
          <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:gap-7">
            {/* Left: Live Model Inputs */}
            <div className="space-y-3.5 lg:col-span-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-content-secondary">
                  Model Inputs
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setValues(DEFAULT_VALUES)}
                    className="text-xs font-medium text-content-secondary transition-colors hover:text-content-primary hover:underline cursor-pointer"
                  >
                    Default
                  </button>
                  <button
                    type="button"
                    onClick={() => setValues(MEDIAN_VALUES)}
                    className="text-xs font-medium text-primary-strong transition-colors hover:underline cursor-pointer"
                  >
                    Load median values
                  </button>
                </div>
              </div>

              {/* OverallQual Slider */}
              <div>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <label
                    htmlFor="overall-qual"
                    className="font-medium text-content-primary"
                  >
                    Overall Quality (1–10)
                  </label>
                  <span className="font-mono text-sm font-semibold tabular-nums text-primary-strong">
                    {values.OverallQual} / 10
                  </span>
                </div>
                <input
                  id="overall-qual"
                  type="range"
                  min={1}
                  max={10}
                  value={values.OverallQual}
                  onChange={(e) => updateField("OverallQual", e.target.value)}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-subtle accent-primary-strong"
                />
              </div>

              {/* GrLivArea Slider */}
              <div>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <label
                    htmlFor="gr-liv-area"
                    className="font-medium text-content-primary"
                  >
                    Living Area (sq ft)
                  </label>
                  <span className="font-mono text-sm font-semibold tabular-nums text-primary-strong">
                    {values.GrLivArea.toLocaleString("en-US")} sq ft
                  </span>
                </div>
                <input
                  id="gr-liv-area"
                  type="range"
                  min={400}
                  max={4500}
                  step={10}
                  value={values.GrLivArea}
                  onChange={(e) => updateField("GrLivArea", e.target.value)}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-subtle accent-primary-strong"
                />
              </div>

              {/* FullBath Segmented Buttons + Total Rooms */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <span className="mb-1.5 block text-sm font-medium text-content-primary">
                    Full Bathrooms
                  </span>
                  <div className="grid grid-cols-5 gap-2">
                    {[0, 1, 2, 3, 4].map((count) => {
                      const selected = values.FullBath === count;
                      return (
                        <button
                          key={count}
                          type="button"
                          aria-pressed={selected}
                          onClick={() =>
                            setValues((prev) => ({ ...prev, FullBath: count }))
                          }
                          className={`rounded-lg border py-1.5 font-mono text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                            selected
                              ? "border-primary bg-primary text-content-on-primary"
                              : "border-border bg-surface-main text-content-secondary hover:border-primary/40 hover:text-content-primary"
                          }`}
                        >
                          {count}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="tot-rms"
                    className="mb-1.5 block text-sm font-medium text-content-primary"
                  >
                    Total Rooms
                  </label>
                  <input
                    id="tot-rms"
                    type="number"
                    min={1}
                    max={30}
                    value={values.TotRmsAbvGrd}
                    onChange={(e) => updateField("TotRmsAbvGrd", e.target.value)}
                    className="w-full rounded-lg border border-border-strong bg-surface-primary px-3 py-1.5 font-mono text-base tabular-nums text-content-primary sm:text-sm"
                  />
                </div>
              </div>

              {/* Balanced 3x2 grid of remaining numeric features */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label
                    htmlFor="first-flr-sf"
                    className="mb-1 block text-xs font-medium text-content-secondary"
                  >
                    1st Floor (sq ft)
                  </label>
                  <input
                    id="first-flr-sf"
                    type="number"
                    min={0}
                    max={20000}
                    step={5}
                    value={values["1stFlrSF"]}
                    onChange={(e) => updateField("1stFlrSF", e.target.value)}
                    className="w-full rounded-lg border border-border-strong bg-surface-primary px-3 py-1.5 font-mono text-base tabular-nums text-content-primary sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="total-bsmt-sf"
                    className="mb-1 block text-xs font-medium text-content-secondary"
                  >
                    Basement (sq ft)
                  </label>
                  <input
                    id="total-bsmt-sf"
                    type="number"
                    min={0}
                    max={20000}
                    step={5}
                    value={values.TotalBsmtSF}
                    onChange={(e) => updateField("TotalBsmtSF", e.target.value)}
                    className="w-full rounded-lg border border-border-strong bg-surface-primary px-3 py-1.5 font-mono text-base tabular-nums text-content-primary sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="garage-area"
                    className="mb-1 block text-xs font-medium text-content-secondary"
                  >
                    Garage (sq ft)
                  </label>
                  <input
                    id="garage-area"
                    type="number"
                    min={0}
                    max={5000}
                    step={5}
                    value={values.GarageArea}
                    onChange={(e) => updateField("GarageArea", e.target.value)}
                    className="w-full rounded-lg border border-border-strong bg-surface-primary px-3 py-1.5 font-mono text-base tabular-nums text-content-primary sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lot-area"
                    className="mb-1 block text-xs font-medium text-content-secondary"
                  >
                    Lot Area (sq ft)
                  </label>
                  <input
                    id="lot-area"
                    type="number"
                    min={0}
                    max={500000}
                    step={5}
                    value={values.LotArea}
                    onChange={(e) => updateField("LotArea", e.target.value)}
                    className="w-full rounded-lg border border-border-strong bg-surface-primary px-3 py-1.5 font-mono text-base tabular-nums text-content-primary sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="year-built"
                    className="mb-1 block text-xs font-medium text-content-secondary"
                  >
                    Year Built
                  </label>
                  <input
                    id="year-built"
                    type="number"
                    min={1800}
                    max={2030}
                    value={values.YearBuilt}
                    onChange={(e) => updateField("YearBuilt", e.target.value)}
                    className="w-full rounded-lg border border-border-strong bg-surface-primary px-3 py-1.5 font-mono text-base tabular-nums text-content-primary sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="year-remod"
                    className="mb-1 block text-xs font-medium text-content-secondary"
                  >
                    Year Remodeled
                  </label>
                  <input
                    id="year-remod"
                    type="number"
                    min={1800}
                    max={2030}
                    value={values.YearRemodAdd}
                    onChange={(e) => updateField("YearRemodAdd", e.target.value)}
                    className="w-full rounded-lg border border-border-strong bg-surface-primary px-3 py-1.5 font-mono text-base tabular-nums text-content-primary sm:text-sm"
                  />
                </div>
              </div>

              {validationError ? (
                <p role="alert" className="text-xs font-medium text-danger">
                  {validationError}
                </p>
              ) : (
                <p className="text-xs text-content-secondary">
                  Auto-predict enabled — changes update automatically after a
                  short pause.
                </p>
              )}
            </div>

            {/* Right: Live Prediction Output & Feature Importances */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-content-secondary">
                    Prediction Output
                  </span>
                  <span className="font-mono text-xs text-content-secondary">
                    {loading
                      ? "Updating..."
                      : result
                        ? `Live · ${result.latency_ms} ms`
                        : "Connecting..."}
                  </span>
                </div>

                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-border bg-surface-main p-4 sm:p-5"
                >
                  {error ? (
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-danger">
                        Prediction unavailable
                      </p>
                      <p className="text-xs leading-relaxed text-content-secondary">
                        {error}
                      </p>
                    </div>
                  ) : result ? (
                    <div
                      className={`space-y-1.5 transition-opacity duration-150 ${
                        loading ? "opacity-65" : "opacity-100"
                      }`}
                    >
                      <p className="font-mono text-3xl font-bold tracking-tight tabular-nums text-primary-strong sm:text-4xl">
                        {usdFormatter.format(result.predicted_price)}
                      </p>
                      <p className="text-sm text-content-secondary">
                        10th–90th percentile across 200 trees:{" "}
                        <span className="whitespace-nowrap font-mono font-semibold tabular-nums text-content-primary">
                          {formatCompactUsd(result.range_low)} –{" "}
                          {formatCompactUsd(result.range_high)}
                        </span>
                      </p>
                      <p className="pt-0.5 font-mono text-xs text-content-secondary">
                        Model: {result.model_version}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <p className="font-mono text-2xl font-bold text-content-primary">
                        Calculating...
                      </p>
                      <p className="text-sm text-content-secondary">
                        Fetching initial estimate from the trained model.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="mb-2 text-sm font-bold text-content-primary">
                  Top Feature Importances
                </h4>
                <div className="space-y-2">
                  {displayedImportances.map((item) => {
                    const pct = Math.round(item.importance * 1000) / 10;
                    const barWidth = Math.min(100, (item.importance / 0.4) * 100);
                    return (
                      <div key={item.feature} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-content-secondary">
                            {FEATURE_LABELS[item.feature] ?? item.feature}
                          </span>
                          <span className="font-mono font-semibold tabular-nums text-content-primary">
                            {pct.toFixed(1)}%
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
                          <div
                            className="h-full rounded-full bg-primary-strong"
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
