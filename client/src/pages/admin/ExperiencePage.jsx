import { useState } from "react";
import { toast } from "react-hot-toast";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useSiteContent } from "../../context/SiteContentContext";

const emptyEntry = {
  title: "",
  subtitle: "",
  description: "",
};

export default function ExperiencePage() {
  const { content, setExperience, saving } = useSiteContent();
  const entries = content.experience ?? [];
  const [form, setForm] = useState(emptyEntry);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const inputClass =
    "w-full rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-ink outline-none";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const resetForm = () => {
    setForm(emptyEntry);
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.subtitle.trim() || !form.description.trim()) {
      toast.error("Role, period, and description are required");
      return;
    }

    const editingEntry = editingId
      ? entries.find(
          (item) =>
            item.id === editingId ||
            `${item.title}-${item.subtitle}` === editingId,
        )
      : null;

    const entry = {
      id: editingEntry?.id || crypto.randomUUID(),
      title: form.title.trim(),
      subtitle: form.subtitle.trim(),
      description: form.description.trim(),
    };

    const next = editingId
      ? entries.map((item) => {
          const itemKey = item.id || `${item.title}-${item.subtitle}`;
          return item.id === editingId || itemKey === editingId ? entry : item;
        })
      : [entry, ...entries];

    try {
      await setExperience(next);
      toast.success(editingId ? "Journey entry updated" : "Journey entry added");
      resetForm();
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Unable to save journey entry",
      );
    }
  };

  const handleEdit = (item) => {
    setForm({
      title: item.title,
      subtitle: item.subtitle,
      description: item.description,
    });
    setEditingId(item.id || `${item.title}-${item.subtitle}`);
    setShowForm(true);
  };

  const handleDelete = async (id, fallbackKey) => {
    const next = entries.filter(
      (item) => (item.id || `${item.title}-${item.subtitle}`) !== (id || fallbackKey),
    );

    try {
      await setExperience(next);
      if (editingId === id) resetForm();
      toast.success("Journey entry removed");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Unable to remove journey entry",
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 surface-panel sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Journey</h1>
          <p className="mt-1 text-sm text-muted">
            Manage your work history shown on the About page. The bio at the top
            of About is edited in Profile.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            if (showForm) resetForm();
            else setShowForm(true);
          }}
        >
          {showForm ? "Cancel" : "Add entry"}
        </Button>
      </div>

      {showForm ? (
        <Card>
          <form className="space-y-3" onSubmit={handleSubmit}>
            <input
              className={inputClass}
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Role / title (e.g. Full-Stack Developer)"
            />
            <input
              className={inputClass}
              name="subtitle"
              value={form.subtitle}
              onChange={handleChange}
              placeholder="Period (e.g. 2023 - Present)"
            />
            <textarea
              className={`${inputClass} min-h-28`}
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="What you worked on and achieved"
            />
            <Button type="submit" disabled={saving}>
              {editingId ? "Update entry" : "Add entry"}
            </Button>
          </form>
        </Card>
      ) : null}

      {entries.length === 0 ? (
        <Card>
          <p className="text-sm text-muted">
            No journey entries yet. Add your first role or milestone.
          </p>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {entries.map((item) => {
            const itemKey = item.id || `${item.title}-${item.subtitle}`;

            return (
              <Card key={itemKey}>
                <p className="text-sm text-indigo-600 dark:text-indigo-300">
                  {item.subtitle}
                </p>
                <h2 className="mt-1 text-xl font-semibold text-ink">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
                <div className="mt-4 flex gap-4 text-sm">
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    className="text-indigo-600 dark:text-indigo-300"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id, itemKey)}
                    className="text-red-400"
                  >
                    Delete
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
