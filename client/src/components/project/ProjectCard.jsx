import { Link } from "react-router-dom";
import { ArrowUpRight, Github, Images } from "lucide-react";
import Card from "../ui/Card";

export default function ProjectCard({ project }) {
  const hasLive = Boolean(project.liveUrl);
  const hasGithub = Boolean(project.githubUrl);
  const detailPath = `/projects/${project.id}`;
  const cover = project.imageUrl || project.images?.[0] || null;
  const imageCount = project.images?.length || (project.imageUrl ? 1 : 0);

  return (
    <Card className="group flex h-full flex-col gap-4 overflow-hidden p-4 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/40 hover:shadow-lg">
      <Link
        to={detailPath}
        className="relative block overflow-hidden rounded-2xl"
      >
        {cover ? (
          <img
            src={cover}
            alt={project.title}
            className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-44 items-center justify-center bg-gradient-to-br from-indigo-500/20 to-emerald-500/10 text-sm text-muted">
            No image
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition group-hover:opacity-100" />
        {imageCount > 1 ? (
          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[11px] text-white backdrop-blur">
            <Images size={12} /> {imageCount}
          </span>
        ) : null}
        <span
          className={`absolute left-2 top-2 rounded-full px-3 py-1 text-xs backdrop-blur ${
            hasLive
              ? "bg-emerald-500/80 text-white"
              : "bg-slate-700/70 text-slate-100"
          }`}
        >
          {hasLive ? "Live" : "Draft"}
        </span>
      </Link>

      <Link to={detailPath} className="space-y-2">
        <h3 className="text-xl font-semibold text-ink transition group-hover:text-indigo-600 dark:group-hover:text-indigo-300">
          {project.title}
        </h3>
        <p className="line-clamp-3 text-sm text-muted">{project.description}</p>
      </Link>

      {project.technologies?.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((technology) => (
            <span
              key={technology}
              className="rounded-full bg-indigo-500/10 px-2.5 py-1 text-[11px] font-medium text-indigo-700 dark:text-indigo-300"
            >
              {technology}
            </span>
          ))}
          {project.technologies.length > 4 ? (
            <span className="rounded-full bg-slate-500/10 px-2.5 py-1 text-[11px] text-muted">
              +{project.technologies.length - 4}
            </span>
          ) : null}
        </div>
      ) : null}

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3">
        <div className="flex flex-wrap gap-2">
          {hasGithub ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-line bg-page px-2.5 py-1 text-xs text-muted transition hover:text-ink"
            >
              <Github size={12} /> GitHub
            </a>
          ) : null}
          {hasLive ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line bg-page px-2.5 py-1 text-xs text-muted transition hover:text-ink"
            >
              Live Demo
            </a>
          ) : null}
        </div>
        <Link
          to={detailPath}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-300"
        >
          Details <ArrowUpRight size={15} />
        </Link>
      </div>
    </Card>
  );
}
