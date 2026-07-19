import { Link } from "react-router-dom";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useProjects } from "../../hooks/useProjects";
import { useSiteContent } from "../../context/SiteContentContext";

export default function AdminDashboardPage() {
  const { data: projects = [], isLoading } = useProjects();
  const { content } = useSiteContent();
  const blogs = content.blogs ?? [];
  const skillCount = content.skillsByCategory.reduce(
    (total, group) => total + group.items.length,
    0,
  );
  const recentProjects = [...projects]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 5);

  const stats = [
    { label: "Total Projects", value: isLoading ? "…" : String(projects.length) },
    { label: "Total Blogs", value: String(blogs.length) },
    { label: "Total Skills", value: String(skillCount) },
    {
      label: "Live Projects",
      value: isLoading
        ? "…"
        : String(projects.filter((project) => project.liveUrl).length),
    },
  ];

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-semibold text-ink">Dashboard</h1>
        <p className="mt-2 text-muted">
          Overview of your portfolio CMS activity and key content metrics.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <p className="text-sm text-muted">{stat.label}</p>
            <p className="mt-3 text-3xl font-semibold text-ink">
              {stat.value}
            </p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <h2 className="text-xl font-semibold text-ink">Recent projects</h2>
          {isLoading ? (
            <p className="mt-4 text-sm text-muted">Loading...</p>
          ) : recentProjects.length === 0 ? (
            <p className="mt-4 text-sm text-muted">
              No projects yet. Create your first one.
            </p>
          ) : (
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {recentProjects.map((project) => (
                <li
                  key={project.id}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="text-slate-200">{project.title}</span>
                  <Link
                    to={`/admin/projects/${project.id}/edit`}
                    className="text-indigo-300"
                  >
                    Edit
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-ink">Quick actions</h2>
          <div className="mt-4 flex flex-col gap-3">
            <Link to="/admin/projects/create">
              <Button className="w-full">Create Project</Button>
            </Link>
            <Link to="/admin/blogs">
              <Button variant="secondary" className="w-full">
                Manage Blogs
              </Button>
            </Link>
            <Link to="/admin/profile">
              <Button variant="ghost" className="w-full">
                Edit Profile
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
