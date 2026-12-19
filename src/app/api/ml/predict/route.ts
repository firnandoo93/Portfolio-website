import { NextResponse } from "next/server";

const ML_API_BASE_URL = (
  process.env.ML_API_URL || "http://127.0.0.1:8000"
).replace(/\/$/, "");

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { detail: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  try {
    const upstream = await fetch(`${ML_API_BASE_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    const data = await upstream.json().catch(() => null);
    if (!upstream.ok) {
      return NextResponse.json(
        data ?? { detail: "Prediction service returned an error." },
        { status: upstream.status }
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        detail:
          "Prediction API is unreachable. Start the FastAPI backend (`uvicorn main:app --port 8000` inside `ml-api/`) or configure ML_API_URL.",
      },
      { status: 503 }
    );
  }
}
