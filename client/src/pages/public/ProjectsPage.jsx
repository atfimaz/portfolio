import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Card from "../../components/ui/Card";
import ProjectCard from "../../components/project/ProjectCard";
import LoadingSkeleton from "../../components/common/LoadingSkeleton";
import { useProjects } from "../../hooks/useProjects";

export default function ProjectsPage() {
  const { data: projects = [], isLoading } = useProjects();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return projects;
    return projects.filter(
      (project) =>
        project.title.toLowerCase().includes(term) ||
        project.description.toLowerCase().includes(term) ||
        project.details?.toLowerCase().includes(term) ||
        project.technologies?.some((technology) =>
          technology.toLowerCase().includes(term),
        ),
    );
  }, [projects, query]);

  return (
    <div className="space-y-8">
      <section className="surface-panel">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-semibold text-ink">Projects</h1>
            <p className="mt-3 max-w-2xl text-muted">
              A selection of modern web products, design systems, and CMS
              implementations.
            </p>
          </div>
          {!isLoading && projects.length > 0 ? (
            <p className="text-sm text-muted">
              {projects.length} project{projects.length === 1 ? "" : "s"}
            </p>
          ) : null}
        </div>

        {projects.length > 0 ? (
          <div className="relative mt-6 max-w-md">
            <Search
              size={16}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects..."
              className="w-full rounded-full border border-line bg-panel py-2.5 pl-10 pr-4 text-sm text-ink outline-none transition focus:border-indigo-400/60"
            />
          </div>
        ) : null}
      </section>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <LoadingSkeleton />
          <LoadingSkeleton />
          <LoadingSkeleton />
        </div>
      ) : projects.length === 0 ? (
        <Card>
          <p className="text-sm text-muted">
            No projects published yet. Check back soon.
          </p>
        </Card>
      ) : filtered.length === 0 ? (
        <Card>
          <p className="text-sm text-muted">
            No projects match "{query}". Try a different search.
          </p>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
