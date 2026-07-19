import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useDeleteProject, useProjects } from "../../hooks/useProjects";
import { useDebounce } from "../../hooks/useDebounce";

export default function AdminProjectsPage() {
  const { data: projects = [], isLoading } = useProjects();
  const deleteProject = useDeleteProject();
  const [query, setQuery] = useState("");
  const [showLiveOnly, setShowLiveOnly] = useState(false);
  const debouncedQuery = useDebounce(query, 250);

  const filteredProjects = useMemo(() => {
    const normalized = debouncedQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesQuery =
        !normalized ||
        project.title?.toLowerCase().includes(normalized) ||
        project.description?.toLowerCase().includes(normalized);

      const matchesLive = !showLiveOnly || Boolean(project.liveUrl);

      return matchesQuery && matchesLive;
    });
  }, [projects, debouncedQuery, showLiveOnly]);

  const handleDelete = async (id) => {
    try {
      await deleteProject.mutateAsync(id);
      toast.success("Project deleted");
    } catch (error) {
      toast.error("Unable to delete project");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 surface-panel sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Projects</h1>
          <p className="mt-1 text-sm text-muted">
            Manage your portfolio projects, status, and publishing flow.
          </p>
        </div>
        <Link to="/admin/projects/create">
          <Button>Create Project</Button>
        </Link>
      </div>

      <Card className="space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <label className="flex items-center gap-2 rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-muted md:min-w-[280px]">
            <Search size={16} />
            <input
              className="w-full bg-transparent outline-none"
              placeholder="Search projects"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <button
            type="button"
            onClick={() => setShowLiveOnly((value) => !value)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
              showLiveOnly
                ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-300"
                : "border-line text-muted"
            }`}
          >
            {showLiveOnly ? "Showing live only" : "Filter: live only"}
          </button>
        </div>

        {isLoading ? (
          <p className="text-sm text-muted">Loading projects...</p>
        ) : filteredProjects.length === 0 ? (
          <p className="text-sm text-muted">No projects match your search.</p>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-line">
            <table className="min-w-full divide-y divide-line text-sm">
              <thead className="bg-page text-left text-muted">
                <tr>
                  <th className="px-4 py-3">Title</th>
                  <th className="px-4 py-3">Description</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line bg-panel text-muted">
                {filteredProjects.map((project) => (
                  <tr key={project.id}>
                    <td className="px-4 py-3 font-medium text-ink">
                      {project.title}
                    </td>
                    <td className="max-w-md truncate px-4 py-3">
                      {project.description}
                    </td>
                    <td className="px-4 py-3">
                      {project.liveUrl ? (
                        <span className="text-emerald-300">Live</span>
                      ) : (
                        <span className="text-slate-500">No live URL</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Link
                          to={`/admin/projects/${project.id}/edit`}
                          className="text-indigo-300"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(project.id)}
                          className="text-red-400"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
