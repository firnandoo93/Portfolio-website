"use client";

import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/profile";
import {
  ArrowRightIcon,
  CodeIcon,
  DownloadIcon,
  ImageIcon,
} from "../ui/Icons";
import { NeuralGraphBackground } from "../ui/NeuralGraphBackground";
import { TypewriterHeadline } from "../ui/TypewriterHeadline";

export function HeroSection() {
  const [portraitSrc, setPortraitSrc] = useState<string>(profile.portraitSrc);

  return (
    <section
      id="hero"
      className="snap-section relative flex min-h-[100dvh] items-center overflow-hidden bg-surface-main pt-24 pb-16 lg:pt-20 lg:pb-12"
    >
      <NeuralGraphBackground />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Introduction & CTAs */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-secondary/35 bg-surface-primary/85 px-3.5 py-1.5 backdrop-blur-sm">
              <span
                className="h-2 w-2 rounded-full bg-primary-strong"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold uppercase tracking-widest text-secondary-strong">
                {profile.eyebrow}
              </span>
            </div>

            <TypewriterHeadline prefix="Hi, I'm " highlight={profile.brand} />

            <p className="mb-8 max-w-xl text-base leading-relaxed text-content-secondary text-pretty sm:text-lg">
              {profile.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-content-on-primary shadow-sm transition-colors hover:bg-primary-hover active:scale-[0.98]"
              >
                <span>See My Work</span>
                <ArrowRightIcon />
              </a>

              <a
                href={profile.cvPath}
                download={profile.cvDownloadName}
                className="inline-flex items-center gap-2.5 rounded-xl border border-border-strong bg-surface-primary/95 px-6 py-3 text-sm font-semibold text-content-primary shadow-sm transition-colors hover:border-primary-strong/50 hover:bg-surface-subtle active:scale-[0.98]"
              >
                <DownloadIcon className="h-4 w-4 text-primary-strong" />
                <span>Download CV</span>
              </a>
            </div>

            <div className="mt-8 flex items-center gap-2.5 text-xs text-content-secondary sm:mt-10 sm:text-sm">
              <span
                className="relative flex h-2.5 w-2.5 flex-shrink-0"
                aria-hidden="true"
              >
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              </span>
              <span>{profile.availabilityText}</span>
            </div>
          </div>

          {/* Right Column: Framed Portrait Window Card */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none">
              <div className="group relative overflow-hidden rounded-2xl border border-border bg-surface-primary shadow-xl shadow-slate-200/70 transition-[border-color] duration-200 hover:border-primary/50 dark:shadow-black/45">
                <div className="flex select-none items-center justify-between border-b border-border bg-surface-main px-4 py-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="inline-block h-3 w-3 rounded-full border border-[#E0443E]/50 bg-[#FF5F56]" />
                    <span className="inline-block h-3 w-3 rounded-full border border-[#DEA123]/50 bg-[#FFBD2E]" />
                    <span className="inline-block h-3 w-3 rounded-full border border-[#1AAB29]/50 bg-[#27C93F]" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-content-secondary">
                    <ImageIcon className="h-3.5 w-3.5 text-primary-strong" />
                    <span>{profile.portraitFilename}</span>
                  </div>
                </div>

                <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-gradient-to-b from-surface-subtle via-surface-main to-surface-subtle sm:aspect-[3/4] lg:aspect-[4/5]">
                  <Image
                    src={portraitSrc}
                    alt={profile.portraitAlt}
                    width={500}
                    height={625}
                    sizes="(max-width: 640px) 384px, (max-width: 1024px) 448px, 460px"
                    priority
                    onError={() =>
                      setPortraitSrc("/images/profile-placeholder.svg")
                    }
                    className="h-full w-full object-cover object-[center_15%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.02]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface-primary/90 via-surface-primary/30 to-transparent"
                  />

                  <div className="absolute right-4 bottom-4 left-4 flex items-center gap-3 rounded-xl border border-border bg-surface-primary/95 p-3 shadow-lg shadow-slate-300/40 backdrop-blur-md dark:shadow-black/50 sm:p-3.5">
                    <div
                      aria-hidden="true"
                      className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary-strong"
                    >
                      <CodeIcon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono text-xs font-semibold uppercase tracking-wider text-accent-strong">
                        {profile.technicalFocusLabel}
                      </span>
                      <span className="block truncate text-xs font-semibold text-content-primary sm:text-sm">
                        {profile.technicalFocusValue}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-tr from-primary/20 via-secondary/15 to-transparent opacity-70 blur-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
