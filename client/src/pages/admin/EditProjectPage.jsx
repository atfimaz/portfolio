import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import Card from "../../components/ui/Card";
import ProjectForm from "../../components/project/ProjectForm";
import { useProject, useUpdateProject } from "../../hooks/useProjects";

export default function EditProjectPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useProject(id);
  const updateProject = useUpdateProject();

  const handleSubmit = async (payload) => {
    try {
      await updateProject.mutateAsync({ id, payload });
      toast.success("Project updated successfully");
      navigate("/admin/projects");
    } catch (error) {
      toast.error("Unable to update project");
    }
  };

  if (isLoading) {
    return <p className="text-muted">Loading project...</p>;
  }

  return (
    <div className="space-y-6">
      <div className="surface-panel">
        <h1 className="text-2xl font-semibold text-ink">Edit Project</h1>
        <p className="mt-2 text-sm text-muted">
          Update the content and links for an existing portfolio project.
        </p>
      </div>
      <Card>
        <ProjectForm
          onSubmit={handleSubmit}
          initialValues={data || {}}
          submitLabel="Update Project"
        />
      </Card>
    </div>
  );
}
