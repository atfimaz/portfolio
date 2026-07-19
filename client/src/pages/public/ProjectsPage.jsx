import Card from "../../components/ui/Card";
import ProjectCard from "../../components/project/ProjectCard";
import { useProjects } from "../../hooks/useProjects";

export default function ProjectsPage() {
  const { data: projects = [], isLoading } = useProjects();

  return (
    <div className="space-y-8">
      <section className="surface-panel">
        <h1 className="text-3xl font-semibold text-ink">Projects</h1>
        <p className="mt-3 text-muted">
          A selection of modern web products, design systems, and CMS
          implementations.
        </p>
      </section>

      {isLoading ? (
        <p className="text-muted">Loading projects...</p>
      ) : projects.length === 0 ? (
        <Card>
          <p className="text-sm text-muted">
            No projects published yet. Check back soon.
          </p>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
