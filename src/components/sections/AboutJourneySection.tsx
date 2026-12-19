import { journeyItems } from "@/data/journey";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { AwardIcon, BriefcaseIcon, FolderCodeIcon } from "../ui/Icons";
import { SectionHeading } from "../ui/SectionHeading";

function StatIcon({
  icon,
}: {
  icon: "projects" | "certificates" | "experience";
}) {
  if (icon === "projects") return <FolderCodeIcon className="h-5 w-5" />;
  if (icon === "certificates") return <AwardIcon className="h-5 w-5" />;
  return <BriefcaseIcon className="h-5 w-5" />;
}

export function AboutJourneySection() {
  return (
    <section
      id="about"
      className="border-t border-border bg-surface-main py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Background"
          title="About & Journey"
          className="mb-10 sm:mb-12"
        />

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Column: About Me card + 3 Stat cards */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex-1 rounded-2xl border border-border bg-surface-primary p-6 shadow-sm sm:p-7">
              <h3 className="mb-4 text-lg font-bold text-content-primary">
                About Me
              </h3>
              <p className="text-sm leading-relaxed text-content-secondary text-pretty sm:text-base">
                {profile.aboutBio}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {profile.stats.map((stat) => {
                const value =
                  stat.icon === "projects"
                    ? String(projects.length)
                    : stat.value;

                const cardBody = (
                  <>
                    <div
                      aria-hidden="true"
                      className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary-strong"
                    >
                      <StatIcon icon={stat.icon} />
                    </div>
                    <span className="block font-mono text-2xl font-bold tabular-nums text-content-primary">
                      {value}
                    </span>
                    <span className="mt-1 block text-xs font-medium text-content-secondary">
                      {stat.label}
                    </span>
                  </>
                );

                if ("href" in stat && stat.href) {
                  return (
                    <a
                      key={stat.label}
                      href={stat.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-2xl border border-border bg-surface-primary p-5 shadow-sm transition-[border-color,box-shadow] hover:border-primary/50 hover:shadow-md"
                    >
                      {cardBody}
                    </a>
                  );
                }

                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-border bg-surface-primary p-5 shadow-sm"
                  >
                    {cardBody}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Full-height Learning Journey card (clean header, no Timeline badge) */}
          <div className="flex flex-col rounded-2xl border border-border bg-surface-primary p-6 shadow-sm sm:p-7 lg:col-span-6">
            <h3 className="mb-6 text-lg font-bold text-content-primary">
              Learning Journey
            </h3>

            <div className="relative flex-1 space-y-7 pl-8">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[7px] w-[2px]"
                style={{
                  background:
                    "linear-gradient(to bottom, rgb(var(--color-primary-strong)), rgb(var(--color-border)))",
                }}
              />

              {journeyItems.map((item) => (
                <div key={item.institution} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-8 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                      item.isCurrent
                        ? "border-primary-strong bg-surface-primary"
                        : "border-border-strong bg-surface-main"
                    }`}
                  >
                    {item.isCurrent ? (
                      <span className="h-2 w-2 rounded-full bg-primary-strong" />
                    ) : null}
                  </span>

                  <span
                    className={`mb-2 inline-block rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold ${
                      item.isCurrent
                        ? "bg-marquee-bg text-primary-strong"
                        : "bg-surface-main text-content-secondary"
                    }`}
                  >
                    {item.period}
                  </span>

                  <h4 className="text-base font-bold text-content-primary">
                    {item.institution}
                  </h4>

                  <p className="mt-1 text-sm leading-relaxed text-content-secondary">
                    {item.summary}
                    {item.emphasis ? <em>{item.emphasis}</em> : null}
                    {item.trailingSummary ?? null}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
