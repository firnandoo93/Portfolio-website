export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-surface-primary focus:text-content-primary focus:text-sm focus:font-semibold focus:border focus:border-primary-strong focus:shadow-lg"
    >
      Skip to main content
    </a>
  );
}
