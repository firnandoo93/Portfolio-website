"use client";

import { useEffect, useState } from "react";

type Phase = "playing" | "exiting" | "done";

const BOOT_STORAGE_KEY = "firnando-boot-seen";

export function TerminalPreloader() {
  const [phase, setPhase] = useState<Phase>("playing");

  useEffect(() => {
    const alreadyDone =
      document.documentElement.getAttribute("data-boot-done") === "1" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (alreadyDone) {
      setPhase("done");
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const exitTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setPhase("exiting");
    }, 1320);

    const doneTimer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(BOOT_STORAGE_KEY, "1");
      } catch {
        // Ignore storage access errors
      }
      document.documentElement.setAttribute("data-boot-done", "1");
      setPhase("done");
    }, 1820);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      id="boot-preloader"
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-surface-main p-5 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === "exiting"
          ? "pointer-events-none scale-[1.03] opacity-0"
          : "scale-100 opacity-100"
      }`}
    >
      <div className="w-full max-w-sm overflow-hidden rounded-xl border border-border bg-surface-primary shadow-xl shadow-slate-200/60 dark:shadow-black/50">
        {/* macOS-style window header matching Hero portrait card */}
        <div className="flex items-center justify-between border-b border-border bg-surface-main px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full border border-[#E0443E]/40 bg-[#FF5F56]" />
            <span className="inline-block h-2.5 w-2.5 rounded-full border border-[#DEA123]/40 bg-[#FFBD2E]" />
            <span className="inline-block h-2.5 w-2.5 rounded-full border border-[#1AAB29]/40 bg-[#27C93F]" />
          </div>
          <span className="font-mono text-xs text-content-secondary">
            boot.py
          </span>
        </div>

        {/* Boot status log */}
        <div className="space-y-2.5 p-4 font-mono text-xs leading-relaxed sm:p-5">
          <div
            className="boot-line flex items-center justify-between gap-2 text-content-secondary"
            style={{ animationDelay: "80ms" }}
          >
            <span className="truncate">
              <span className="text-primary-strong">&gt;</span>{" "}
              load_model(&quot;house_price.joblib&quot;)
            </span>
            <span className="flex-shrink-0 font-semibold text-emerald-600 dark:text-emerald-400">
              OK
            </span>
          </div>

          <div
            className="boot-line flex items-center justify-between gap-2 text-content-secondary"
            style={{ animationDelay: "360ms" }}
          >
            <span className="truncate">
              <span className="text-primary-strong">&gt;</span>{" "}
              init_neural_graph(nodes=68)
            </span>
            <span className="flex-shrink-0 font-semibold text-emerald-600 dark:text-emerald-400">
              OK
            </span>
          </div>

          <div
            className="boot-line flex items-center justify-between gap-2 font-semibold text-content-primary"
            style={{ animationDelay: "640ms" }}
          >
            <span className="truncate">
              <span className="text-primary-strong">&gt;</span>{" "}
              portfolio.launch()
              <span className="boot-cursor" />
            </span>
            <span className="flex-shrink-0 text-primary-strong">READY</span>
          </div>
        </div>

        {/* Bottom progress rail */}
        <div className="h-1 w-full bg-surface-subtle">
          <div className="boot-progress h-full origin-left bg-primary-strong" />
        </div>
      </div>
    </div>
  );
}
