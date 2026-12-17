import { profile } from "@/content/profile";
import type { Dictionary } from "@/i18n";
import { cn } from "@/lib/cn";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";

export function SocialLinks({
  t,
  className,
}: {
  t: Dictionary;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-2 text-sm",
        className,
      )}
    >
      <li>
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link inline-flex min-h-10 items-center gap-2 py-2 text-muted transition-colors hover:text-accent"
        >
          <GitHubIcon className="h-4 w-4" />
          <span>GitHub</span>
          <span className="sr-only"> ({t.a11y.opensInNewTab})</span>
        </a>
      </li>
      <li>
        <a
          href={profile.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link inline-flex min-h-10 items-center gap-2 py-2 text-muted transition-colors hover:text-accent"
        >
          <LinkedInIcon className="h-4 w-4" />
          <span>LinkedIn</span>
          <span className="sr-only"> ({t.a11y.opensInNewTab})</span>
        </a>
      </li>
    </ul>
  );
}
