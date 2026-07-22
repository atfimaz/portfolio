import { useState } from "react";
import { toast } from "react-hot-toast";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useSiteContent } from "../../context/SiteContentContext";

export default function SkillsPage() {
  const { content, setSkills } = useSiteContent();
  const [category, setCategory] = useState("");
  const [skill, setSkill] = useState("");

  const handleAdd = async (event) => {
    event.preventDefault();
    const nextCategory = category.trim();
    const nextSkill = skill.trim();
    if (!nextCategory || !nextSkill) {
      toast.error("Category and skill are required");
      return;
    }

    const existing = content.skillsByCategory.find(
      (group) => group.category.toLowerCase() === nextCategory.toLowerCase(),
    );

    let next;
    if (existing) {
      if (existing.items.includes(nextSkill)) {
        toast.error("Skill already exists in that category");
        return;
      }
      next = content.skillsByCategory.map((group) =>
        group.category === existing.category
          ? { ...group, items: [...group.items, nextSkill] }
          : group,
      );
    } else {
      next = [
        ...content.skillsByCategory,
        { category: nextCategory, items: [nextSkill] },
      ];
    }

    try {
      await setSkills(next);
      setSkill("");
      toast.success("Skill added");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to save skill");
    }
  };

  const handleRemove = async (categoryName, skillName) => {
    const next = content.skillsByCategory
      .map((group) =>
        group.category === categoryName
          ? {
              ...group,
              items: group.items.filter((item) => item !== skillName),
            }
          : group,
      )
      .filter((group) => group.items.length > 0);

    try {
      await setSkills(next);
      toast.success("Skill removed");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to remove skill");
    }
  };

  return (
    <div className="space-y-6">
      <div className="surface-panel">
        <h1 className="text-2xl font-semibold text-ink">Skills</h1>
        <p className="mt-2 text-sm text-muted">
          Manage skill categories shown on the About page.
        </p>
      </div>

      <Card>
        <form
          onSubmit={handleAdd}
          className="grid gap-3 md:grid-cols-[1fr_1fr_auto]"
        >
          <input
            className="w-full rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-ink outline-none"
            placeholder="Category (e.g. Frontend)"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          />
          <input
            className="w-full rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-ink outline-none"
            placeholder="Skill (e.g. React)"
            value={skill}
            onChange={(event) => setSkill(event.target.value)}
          />
          <Button type="submit">Add skill</Button>
        </form>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {content.skillsByCategory.map((group) => (
          <Card key={group.category}>
            <p className="text-sm text-indigo-300">{group.category}</p>
            <ul className="mt-4 space-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between gap-3 text-sm text-muted"
                >
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => handleRemove(group.category, item)}
                    className="text-red-400"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
