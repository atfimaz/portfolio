import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import Card from "../../components/ui/Card";
import ProjectForm from "../../components/project/ProjectForm";
import { useCreateProject } from "../../hooks/useProjects";

export default function CreateProjectPage() {
  const navigate = useNavigate();
  const createProject = useCreateProject();

  const handleSubmit = async (payload) => {
    try {
      await createProject.mutateAsync(payload);
      toast.success("Project created successfully");
      navigate("/admin/projects");
    } catch (error) {
      toast.error("Unable to create project");
    }
  };

  return (
    <div className="space-y-6">
      <div className="surface-panel">
        <h1 className="text-2xl font-semibold text-ink">Create Project</h1>
        <p className="mt-2 text-sm text-muted">
          Publish a new portfolio project and connect it to your live
          experience.
        </p>
      </div>
      <Card>
        <ProjectForm onSubmit={handleSubmit} submitLabel="Create Project" />
      </Card>
    </div>
  );
}
