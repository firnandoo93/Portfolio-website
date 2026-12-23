import { profile } from "@/data/profile";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
} from "../ui/Icons";
import { SectionHeading } from "../ui/SectionHeading";

interface ContactSectionProps {
  onOpenEmail: () => void;
}

export function ContactSection({ onOpenEmail }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative bg-transparent py-20 sm:py-28 lg:flex lg:min-h-[calc(100dvh-10.25rem)] lg:flex-col lg:justify-center lg:py-12"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect"
          description="Have an interesting project idea, a question, or just want to say hello? I'd love to hear from you."
          align="center"
          className="mb-10"
        />

        <button
          type="button"
          onClick={onOpenEmail}
          className="mb-10 inline-flex items-center gap-3 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-content-on-primary shadow-sm transition-colors hover:bg-primary-hover active:scale-[0.98] cursor-pointer"
        >
          <MailIcon className="h-5 w-5" />
          <span>Send Me an Email</span>
        </button>

        <div className="flex items-center justify-center gap-4">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-primary text-content-secondary shadow-sm transition-colors hover:border-primary/40 hover:text-primary-strong"
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-primary text-content-secondary shadow-sm transition-colors hover:border-primary/40 hover:text-primary-strong"
          >
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a
            href={profile.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram profile"
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-primary text-content-secondary shadow-sm transition-colors hover:border-primary/40 hover:text-primary-strong"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
