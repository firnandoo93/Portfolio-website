"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";
import {
  CloseIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
} from "../ui/Icons";

interface NavItem {
  id: string;
  label: string;
  href: string;
}

interface MobileMenuProps {
  open: boolean;
  activeSection: string;
  items: readonly NavItem[];
  onClose: () => void;
  onOpenEmail: () => void;
}

export function MobileMenu({
  open,
  activeSection,
  items,
  onClose,
  onOpenEmail,
}: MobileMenuProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm dark:bg-black/65"
      />
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className="fixed top-0 right-0 flex h-[100dvh] w-72 max-w-[85vw] flex-col overflow-y-auto overscroll-contain border-l border-border bg-surface-primary p-6 shadow-2xl"
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="font-bold text-content-primary">Menu</span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-content-secondary transition-colors hover:bg-surface-main hover:text-content-primary cursor-pointer"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation links">
          {items.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={onClose}
                className={`rounded-lg px-4 py-3 text-sm transition-colors ${
                  active
                    ? "bg-primary/10 font-semibold text-primary-strong"
                    : "font-medium text-content-secondary hover:bg-surface-main hover:text-content-primary"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="mt-6 flex items-center justify-around border-t border-border pt-6">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenEmail();
            }}
            aria-label="Send email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-content-secondary transition-colors hover:bg-surface-main hover:text-primary-strong cursor-pointer"
          >
            <MailIcon className="w-5 h-5" />
          </button>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-content-secondary transition-colors hover:bg-surface-main hover:text-primary-strong"
          >
            <GitHubIcon className="w-5 h-5" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-content-secondary transition-colors hover:bg-surface-main hover:text-primary-strong"
          >
            <LinkedInIcon className="w-5 h-5" />
          </a>
          <a
            href={profile.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-content-secondary transition-colors hover:bg-surface-main hover:text-primary-strong"
          >
            <InstagramIcon className="w-5 h-5" />
          </a>
        </div>

        <div className="mt-auto pt-6">
          <a
            href="#contact"
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-content-on-primary shadow-sm transition-colors hover:bg-primary-hover"
          >
            Let&apos;s Connect
          </a>
        </div>
      </div>
    </div>
  );
}
