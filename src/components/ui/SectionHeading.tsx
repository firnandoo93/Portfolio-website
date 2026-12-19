interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  className = "",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "text-center mx-auto max-w-xl" : "max-w-2xl";

  return (
    <div className={`${alignClass} ${className}`}>
      <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-primary-strong mb-3">
        {"// "}
        {eyebrow}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-content-primary text-balance">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-content-secondary text-pretty">
          {description}
        </p>
      ) : null}
    </div>
  );
}
