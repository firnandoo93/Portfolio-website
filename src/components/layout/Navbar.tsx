"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  MenuIcon,
} from "../ui/Icons";
import { ThemeToggle } from "../ui/ThemeToggle";
import { MobileMenu } from "./MobileMenu";

export const NAV_ITEMS = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "demos", label: "Demos", href: "#demos" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

interface NavbarProps {
  onOpenEmail: () => void;
}

export function Navbar({ onOpenEmail }: NavbarProps) {
  const activeSection = useActiveSection(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function closeMobileMenu() {
    setMobileOpen(false);
    window.requestAnimationFrame(() => {
      toggleBtnRef.current?.focus();
    });
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 border-b backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-200 ${
          scrolled
            ? "border-border bg-surface-primary/95 shadow-sm"
            : "border-border bg-surface-primary/85"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          {/* Brand (label in name matches visible text "Firnando") */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-content-primary transition-colors hover:text-primary-strong"
          >
            <Image
              src="/images/logo-nando.svg"
              alt=""
              aria-hidden="true"
              width={32}
              height={32}
              className="h-8 w-8 object-contain motion-safe:transition-transform motion-safe:group-hover:scale-105"
            />
            <span>{profile.brand}</span>
          </a>

          {/* Center navigation pill links (no invalid role="menubar") */}
          <div className="hidden md:flex items-center gap-1 rounded-full border border-border bg-surface-subtle/80 p-1">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={active ? "location" : undefined}
                  className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                    active
                      ? "border-primary/30 bg-surface-primary font-semibold text-primary-strong shadow-sm"
                      : "border-transparent font-medium text-content-secondary hover:bg-surface-primary/70 hover:text-content-primary"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right social icons + mobile menu trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="hidden sm:flex items-center gap-1">
              <button
                type="button"
                onClick={onOpenEmail}
                aria-label="Send email"
                title="Send email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-content-secondary transition-colors hover:border-border hover:bg-surface-primary hover:text-primary-strong cursor-pointer"
              >
                <MailIcon />
              </button>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-content-secondary transition-colors hover:border-border hover:bg-surface-primary hover:text-primary-strong"
              >
                <GitHubIcon />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-content-secondary transition-colors hover:border-border hover:bg-surface-primary hover:text-primary-strong"
              >
                <LinkedInIcon />
              </a>
              <a
                href={profile.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                title="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-content-secondary transition-colors hover:border-border hover:bg-surface-primary hover:text-primary-strong"
              >
                <InstagramIcon />
              </a>
            </div>

            <div
              aria-hidden="true"
              className="mx-0.5 hidden h-5 w-px bg-border sm:block"
            />

            <ThemeToggle />

            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-content-secondary transition-colors hover:border-border hover:bg-surface-primary hover:text-content-primary md:hidden cursor-pointer"
            >
              <MenuIcon />
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu
        open={mobileOpen}
        activeSection={activeSection}
        items={NAV_ITEMS}
        onClose={closeMobileMenu}
        onOpenEmail={onOpenEmail}
      />
    </>
  );
}
