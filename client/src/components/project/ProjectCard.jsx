import { ArrowUpRight, Github } from "lucide-react";
import Card from "../ui/Card";

export default function ProjectCard({ project }) {
  const hasLive = Boolean(project.liveUrl);
  const hasGithub = Boolean(project.githubUrl);
  const link = project.liveUrl || project.githubUrl || null;

  return (
    <Card className="space-y-4 overflow-hidden">
      {project.imageUrl ? (
        <img
          src={project.imageUrl}
          alt={project.title}
          className="h-40 w-full rounded-2xl object-cover"
        />
      ) : (
        <div className="flex h-40 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-emerald-500/10 text-sm text-muted">
          No image
        </div>
      )}
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold text-ink">{project.title}</h3>
          <span
            className={`shrink-0 rounded-full px-3 py-1 text-xs ${
              hasLive
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : "bg-slate-200 text-slate-600 dark:bg-slate-700/80 dark:text-slate-300"
            }`}
          >
            {hasLive ? "Live" : "Draft"}
          </span>
        </div>
        <p className="text-sm text-muted">{project.description}</p>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {hasGithub ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-line bg-page px-2.5 py-1 text-xs text-muted"
            >
              <Github size={12} /> GitHub
            </a>
          ) : null}
          {hasLive ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line bg-page px-2.5 py-1 text-xs text-muted"
            >
              Live Demo
            </a>
          ) : null}
        </div>
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-indigo-600 dark:text-indigo-300"
          >
            View <ArrowUpRight size={16} />
          </a>
        ) : null}
      </div>
    </Card>
  );
}
