import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import Card from "../../components/ui/Card";
import { useProject } from "../../hooks/useProjects";

export default function ProjectDetailPage() {
  const { id } = useParams();
  const { data: project, isLoading, isError } = useProject(id);
  const [activeIndex, setActiveIndex] = useState(0);

  if (isLoading) {
    return <p className="text-muted">Loading project...</p>;
  }

  if (isError || !project) {
    return (
      <div className="space-y-6">
        <Card>
          <h1 className="text-2xl font-semibold text-ink">Project not found</h1>
          <p className="mt-2 text-sm text-muted">
            This project may have been removed or the link is incorrect.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-200 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            <ArrowLeft size={16} />
            Back to projects
          </Link>
        </Card>
      </div>
    );
  }

  const images = project.images?.length
    ? project.images
    : project.imageUrl
      ? [project.imageUrl]
      : [];
  const activeImage = images[activeIndex] || images[0] || null;

  const hasLive = Boolean(project.liveUrl);
  const hasGithub = Boolean(project.githubUrl);
  const createdAt = project.createdAt
    ? new Date(project.createdAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <div className="space-y-8">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-ink"
      >
        <ArrowLeft size={16} />
        Back to projects
      </Link>

      <section className="surface-panel space-y-6">
        {activeImage ? (
          <div className="space-y-3">
            <img
              src={activeImage}
              alt={project.title}
              className="max-h-[28rem] w-full rounded-2xl object-cover"
            />
            {images.length > 1 ? (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {images.map((url, index) => (
                  <button
                    key={`${url}-${index}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`shrink-0 overflow-hidden rounded-xl border-2 transition ${
                      index === activeIndex
                        ? "border-indigo-500"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={url}
                      alt={`${project.title} screenshot ${index + 1}`}
                      className="h-16 w-24 object-cover"
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="flex h-56 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-emerald-500/10 text-sm text-muted">
            No image
          </div>
        )}

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-semibold text-ink">{project.title}</h1>
              <span
                className={`rounded-full px-3 py-1 text-xs ${
                  hasLive
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    : "bg-slate-200 text-slate-600 dark:bg-slate-700/80 dark:text-slate-300"
                }`}
              >
                {hasLive ? "Live" : "Draft"}
              </span>
            </div>
            {createdAt ? (
              <p className="text-sm text-muted">Published {createdAt}</p>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-3">
            {hasGithub ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-slate-200 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <Github size={16} />
                GitHub
              </a>
            ) : null}
            {hasLive ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
              >
                Live Demo
                <ArrowUpRight size={16} />
              </a>
            ) : null}
          </div>
        </div>
      </section>

      <div
        className={`grid gap-6 ${
          project.technologies?.length ? "lg:grid-cols-[1fr_0.45fr]" : ""
        }`}
      >
        <Card className="space-y-4">
          <h2 className="text-xl font-semibold text-ink">About this project</h2>
          <p className="whitespace-pre-wrap text-base leading-relaxed text-muted">
            {project.details || project.description}
          </p>
        </Card>

        {project.technologies?.length > 0 ? (
          <Card className="h-fit space-y-4">
            <h2 className="text-xl font-semibold text-ink">Technology used</h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1.5 text-sm font-medium text-indigo-700 dark:text-indigo-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          </Card>
        ) : null}
      </div>

      {(hasGithub || hasLive) && (
        <Card className="space-y-4">
          <h2 className="text-xl font-semibold text-ink">Links</h2>
          <ul className="space-y-3 text-sm">
            {hasGithub ? (
              <li>
                <span className="text-muted">GitHub: </span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all text-indigo-600 hover:underline dark:text-indigo-300"
                >
                  {project.githubUrl}
                </a>
              </li>
            ) : null}
            {hasLive ? (
              <li>
                <span className="text-muted">Live site: </span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all text-indigo-600 hover:underline dark:text-indigo-300"
                >
                  {project.liveUrl}
                </a>
              </li>
            ) : null}
          </ul>
        </Card>
      )}
    </div>
  );
}
