import { Github, Linkedin, Mail } from "lucide-react";
import { useSiteContent } from "../../context/SiteContentContext";

export default function Footer() {
  const { content } = useSiteContent();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-panel/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-muted sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>
          © {year} {content.name}. Built with React, Vite, and Tailwind CSS.
        </p>
        <div className="flex gap-4">
          {content.socials.github ? (
            <a
              href={content.socials.github}
              aria-label="GitHub"
              className="transition hover:text-ink"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={18} />
            </a>
          ) : null}
          {content.socials.linkedin ? (
            <a
              href={content.socials.linkedin}
              aria-label="LinkedIn"
              className="transition hover:text-ink"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={18} />
            </a>
          ) : null}
          {content.email ? (
            <a
              href={`mailto:${content.email}`}
              aria-label="Email"
              className="transition hover:text-ink"
            >
              <Mail size={18} />
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
