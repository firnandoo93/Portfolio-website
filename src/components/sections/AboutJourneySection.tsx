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
      className="relative flex flex-1 flex-col justify-center border-t border-border bg-transparent py-10 sm:py-12 lg:py-6"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Background"
          title="About & Journey"
          className="mb-6 sm:mb-7 lg:mb-5"
        />

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Left Column: About Me card + 3 Stat cards */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <div className="flex-1 rounded-2xl border border-border bg-surface-primary p-5 shadow-sm sm:p-6">
              <h3 className="mb-3 text-lg font-bold text-content-primary">
                About Me
              </h3>
              <p className="text-sm leading-relaxed text-content-secondary text-pretty sm:text-[15px]">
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
                      className="mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary-strong"
                    >
                      <StatIcon icon={stat.icon} />
                    </div>
                    <span className="block font-mono text-xl font-bold tabular-nums text-content-primary sm:text-2xl">
                      {value}
                    </span>
                    <span className="mt-0.5 block text-xs font-medium text-content-secondary">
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
                      className="block rounded-2xl border border-border bg-surface-primary p-4 shadow-sm transition-[border-color,box-shadow] hover:border-primary/50 hover:shadow-md"
                    >
                      {cardBody}
                    </a>
                  );
                }

                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-border bg-surface-primary p-4 shadow-sm"
                  >
                    {cardBody}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Full-height Learning Journey card (clean header, no Timeline badge) */}
          <div className="flex flex-col rounded-2xl border border-border bg-surface-primary p-5 shadow-sm sm:p-6 lg:col-span-6">
            <h3 className="mb-4 text-lg font-bold text-content-primary">
              Learning Journey
            </h3>

            <div className="relative flex-1 space-y-4.5 pl-8">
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
                    className={`mb-1 inline-block rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold ${
                      item.isCurrent
                        ? "bg-marquee-bg text-primary-strong"
                        : "bg-surface-main text-content-secondary"
                    }`}
                  >
                    {item.period}
                  </span>

                  <h4 className="text-[15px] font-bold text-content-primary">
                    {item.institution}
                  </h4>

                  <p className="mt-0.5 text-xs leading-relaxed text-content-secondary sm:text-[13.5px]">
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
