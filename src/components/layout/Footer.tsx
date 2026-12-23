import Image from "next/image";
import { profile } from "@/data/profile";
import { NAV_ITEMS } from "./Navbar";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="snap-section-end border-t border-border bg-surface-primary">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="flex items-center gap-2 text-sm font-semibold text-content-primary transition-colors hover:text-primary-strong"
        >
          <Image
            src="/images/logo-nando.svg"
            alt=""
            aria-hidden="true"
            width={24}
            height={24}
            className="h-6 w-6 object-contain"
          />
          <span>{profile.brand}</span>
        </a>

        <nav
          className="flex flex-wrap items-center justify-center gap-6"
          aria-label="Footer navigation"
        >
          {NAV_ITEMS.filter((item) => item.id !== "hero").map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-sm text-content-secondary transition-colors hover:text-primary-strong"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="text-sm text-content-secondary">
          &copy; {year} {profile.brand}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
