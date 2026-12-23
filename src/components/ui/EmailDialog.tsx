"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { CheckIcon, CloseIcon, CopyIcon, GmailIcon, MailIcon } from "./Icons";

interface EmailDialogProps {
  open: boolean;
  onClose: () => void;
}

type CopyState = "idle" | "copied" | "error";

export function EmailDialog({ open, onClose }: EmailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const [copyState, setCopyState] = useState<CopyState>("idle");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = "";
      setCopyState("idle");
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = profile.email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (!copied) throw new Error("Copy command rejected");
      }
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopyState("idle"), 2500);
  }

  return (
    <dialog
      id="email-dialog"
      ref={dialogRef}
      aria-labelledby="email-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="relative w-full rounded-2xl border border-border bg-surface-primary p-6 sm:p-7 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-xl text-content-secondary transition-colors hover:bg-surface-main hover:text-content-primary cursor-pointer"
        >
          <CloseIcon />
        </button>

        <div className="flex items-center gap-3.5 pr-8">
          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-strong">
            <MailIcon className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2
              id="email-dialog-title"
              className="text-lg font-bold text-content-primary"
            >
              Contact via Email
            </h2>
            <p className="text-xs text-content-secondary">
              Choose your preferred way to reach out
            </p>
          </div>
        </div>

        <div className="my-5 flex items-center justify-between gap-2 rounded-xl border border-border bg-surface-subtle p-3">
          <span className="min-w-0 truncate font-mono text-xs sm:text-sm font-medium text-content-primary select-all">
            {profile.email}
          </span>
          <span className="flex-shrink-0 rounded-full bg-surface-primary px-2.5 py-0.5 text-xs font-semibold text-primary-strong border border-primary/25">
            Email
          </span>
        </div>

        <div className="space-y-2.5">
          <a
            href={profile.gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-content-on-primary shadow-sm transition-colors hover:bg-primary-hover active:scale-[0.98]"
          >
            <GmailIcon />
            <span>Open in Gmail</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex w-full items-center justify-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold shadow-sm transition-colors active:scale-[0.98] cursor-pointer ${
              copyState === "copied"
                ? "border-success-border bg-success-bg text-success-text"
                : "border-border bg-surface-main text-content-primary hover:border-primary/40 hover:bg-surface-subtle"
            }`}
          >
            {copyState === "copied" ? <CheckIcon /> : <CopyIcon />}
            <span>
              {copyState === "copied"
                ? "Email copied"
                : copyState === "error"
                  ? "Unable to copy"
                  : "Copy Email Address"}
            </span>
          </button>

          <div role="status" aria-live="polite" className="min-h-4 text-center">
            {copyState === "error" ? (
              <p className="text-xs text-danger">
                Copy failed. Select the email address above and press Ctrl/Cmd+C.
              </p>
            ) : null}
          </div>

          <div className="pt-1 text-center">
            <a
              href={`mailto:${profile.email}`}
              className="text-xs text-content-secondary underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary-strong"
            >
              Open in default mail app
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
