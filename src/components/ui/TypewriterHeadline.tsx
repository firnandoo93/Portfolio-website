"use client";

import { useEffect, useState } from "react";

interface TypewriterHeadlineProps {
  prefix: string;
  highlight: string;
}

const TYPING_SPEED_MS = 110;
const ERASING_SPEED_MS = 55;
const PAUSE_AFTER_TYPE_MS = 1800;
const PAUSE_AFTER_ERASE_MS = 450;

export function TypewriterHeadline({
  prefix,
  highlight,
}: TypewriterHeadlineProps) {
  const fullText = prefix + highlight;
  const [visibleLength, setVisibleLength] = useState(fullText.length);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      setReducedMotion(true);
      setVisibleLength(fullText.length);
      return;
    }

    let timeoutId: number | undefined;
    let currentLength = fullText.length;
    let isErasing = true;

    function step() {
      if (isErasing) {
        if (currentLength > 0) {
          currentLength -= 1;
          setVisibleLength(currentLength);
          timeoutId = window.setTimeout(step, ERASING_SPEED_MS);
        } else {
          isErasing = false;
          timeoutId = window.setTimeout(step, PAUSE_AFTER_ERASE_MS);
        }
      } else if (currentLength < fullText.length) {
        currentLength += 1;
        setVisibleLength(currentLength);
        timeoutId = window.setTimeout(step, TYPING_SPEED_MS);
      } else {
        isErasing = true;
        timeoutId = window.setTimeout(step, PAUSE_AFTER_TYPE_MS);
      }
    }

    timeoutId = window.setTimeout(step, PAUSE_AFTER_TYPE_MS);

    function onMotionChange(e: MediaQueryListEvent) {
      if (e.matches) {
        if (timeoutId !== undefined) window.clearTimeout(timeoutId);
        setReducedMotion(true);
        setVisibleLength(fullText.length);
      }
    }

    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [fullText.length]);

  const renderedPrefix =
    visibleLength <= prefix.length
      ? prefix.slice(0, visibleLength)
      : prefix;
  const renderedHighlight =
    visibleLength > prefix.length
      ? highlight.slice(0, visibleLength - prefix.length)
      : "";

  return (
    <h1 className="mb-6 min-h-[2.16em] text-4xl font-extrabold leading-[1.08] tracking-tight text-content-primary sm:min-h-[1.08em] sm:text-5xl lg:text-6xl">
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        <span>{renderedPrefix}</span>
        <span className="text-primary-strong">{renderedHighlight}</span>
        {!reducedMotion ? <span className="typewriter-cursor" /> : null}
      </span>
    </h1>
  );
}
