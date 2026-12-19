# Firnando — Data Science & Machine Learning Portfolio

Personal portfolio website for **Fadel Muhamad Firnando**, built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, paired with a standalone **FastAPI + scikit-learn** inference backend for the live **House Price Valuation** interactive demo.

## Features

- **Hero Section with Interactive Neural Graph** — Lightweight HTML5 2D `<canvas>` background with pointer-reactive connections, click pulse waves, typewriter headline, macOS-style portrait card, and automatic `prefers-reduced-motion` support.
- **About & Learning Journey (Bento Grid)** — Equal-height 2-column layout featuring bio, dynamic project count / certificate / experience stat cards, and a clean vertical timeline.
- **Technical Skills Marquee** — Full-width soft-lavender running-text marquee with consistent vector icons and a static wrapping fallback under `prefers-reduced-motion`.
- **Selected Projects** — Filterable 3-column grid (`All`, `Machine Learning`, `Data Analysis`, `Deep Learning`) with local SVG chart thumbnails, accessible status badges, tech tags, and an empty-state reset button.
- **Interactive Demo (House Price Valuation Model)** — Auto-predicting form (debounced `250 ms` with `AbortController`) for 10 numeric features from the Kaggle House Prices dataset, returning live USD predictions, 10th–90th percentile tree range across 200 trees, latency, and feature importances from a real `.joblib` model.
- **Accessible Contact Modal** — Native `<dialog>` modal with Gmail compose link, clipboard copy with inline success/error feedback, and `mailto:` fallback.

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript (`strict`), Tailwind CSS v4
- **Typography:** `Inter` and `JetBrains Mono` via `next/font/google`
- **ML Backend (`ml-api/`):** Python, FastAPI, Pydantic, scikit-learn, pandas, numpy, joblib
- **Deployment Target:** Vercel (Next.js + FastAPI)

## Project Structure

```text
.
├── ml-api/                       # Standalone FastAPI inference service
│   ├── data/train.csv            # Kaggle House Prices training dataset
│   ├── models/
│   │   ├── house_price.joblib    # Compressed RandomForestRegressor pipeline (~4 MB)
│   │   └── model_metadata.json   # Evaluation metrics, feature importances & ranges
│   ├── main.py                   # FastAPI server (/health, /metadata, /predict)
│   ├── schemas.py                # Pydantic request/response schemas
│   ├── train_export.py           # Reproducible training & quality-gate export script
│   ├── requirements.txt          # Minimal inference-only Python dependencies
│   └── README.md
├── public/
│   ├── cv/Firnando-CV.pdf
│   └── images/
│       ├── firnando.png
│       ├── logo-nando.svg
│       ├── profile-placeholder.svg
│       └── projects/             # SVG project thumbnails
└── src/
    ├── app/
    │   ├── api/ml/predict/route.ts # Proxy route forwarding POST to ML_API_URL
    │   ├── globals.css           # Design tokens (:root RGB), Tailwind @theme & animations
    │   ├── layout.tsx            # Root layout, fonts & SEO metadata
    │   └── page.tsx              # Home page
    ├── components/
    │   ├── layout/               # SkipLink, Navbar, MobileMenu, Footer
    │   ├── sections/             # Hero, AboutJourney, SkillsMarquee, Projects, HousePriceDemo, Contact
    │   └── ui/                   # NeuralGraphBackground, TypewriterHeadline, ProjectCard, EmailDialog, Icons
    ├── data/                     # Strongly-typed content (profile, skills, journey, projects)
    ├── hooks/                    # useActiveSection scroll tracking hook
    └── types/                    # Shared TypeScript interfaces
```

## Model Snapshot (`ml-api/models/house_price.joblib`)

Trained with `ml-api/train_export.py` (adapted from the standalone `house-prices-mlops` project without MLflow/Prometheus/Grafana overhead):

- **Pipeline:** `SimpleImputer(strategy="median")` → `RandomForestRegressor(n_estimators=200, max_features=0.5, random_state=43)`
- **Dataset:** Kaggle House Prices (`1,460` rows: `1,168` train / `292` test)
- **Metrics:** MAE **`$20,812`** (passes `$25,000` quality gate) · RMSE **`$38,454`** · R² **`0.7677`**
- **Artifact size:** `4,107.9 KB`

## Local Development

### 1. Run the Frontend (Next.js)

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### 2. Run the ML API (FastAPI)

In a separate terminal:

```bash
cd ml-api
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\activate
# macOS / Linux:
# source .venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Interactive API docs are available at `http://127.0.0.1:8000/docs`.

> By default, `/api/ml/predict` proxies to `http://127.0.0.1:8000`. If the FastAPI server is not running, the demo displays an honest unavailable notice instead of mock predictions.

### Retrain & Re-export the Model

```bash
cd ml-api
python train_export.py
```

## Customizing Content

- **Profile, bio, stats & social links:** `src/data/profile.ts`
- **Skills marquee items:** `src/data/skills.ts`
- **Learning journey timeline:** `src/data/journey.ts`
- **Project cards:** `src/data/projects.ts` (replace dummy thumbnails in `public/images/projects/`)
- **CV file:** `public/cv/Firnando-CV.pdf`

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploying to Vercel

Recommended setup using **two Vercel projects** connected to this repository:

1. **ML API Project:**
   - Root Directory: `ml-api`
   - Optional env: `ALLOWED_ORIGINS` (your production frontend domain)
2. **Portfolio Frontend Project:**
   - Root Directory: `./`
   - Framework Preset: Next.js
   - Environment Variable: `ML_API_URL=https://<your-ml-api-project>.vercel.app`
