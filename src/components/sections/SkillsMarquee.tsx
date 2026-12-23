import { skills } from "@/data/skills";
import { SkillIcon } from "../ui/Icons";

function SkillTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={`flex shrink-0 items-center gap-7 pr-7 ${
        duplicate ? "marquee-duplicate" : ""
      }`}
    >
      {skills.map((skill) => (
        <li
          key={`${duplicate ? "dup-" : ""}${skill.name}`}
          className="flex items-center gap-7 whitespace-nowrap"
        >
          <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-content-primary sm:text-base">
            <SkillIcon
              id={skill.icon}
              className="h-4 w-4 flex-shrink-0 text-primary-strong sm:h-5 sm:w-5"
            />
            <span>{skill.name}</span>
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-primary/50"
          />
        </li>
      ))}
    </ul>
  );
}

export function SkillsMarquee() {
  return (
    <section
      id="skills"
      aria-label="Technical skills"
      className="relative shrink-0 overflow-hidden border-y border-marquee-border bg-marquee-bg/85 py-4 backdrop-blur-[2px] sm:py-5"
    >
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track">
          <SkillTrack />
          <SkillTrack duplicate />
        </div>
      </div>
    </section>
  );
}
