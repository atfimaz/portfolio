import Card from "../../components/ui/Card";
import { useSiteContent } from "../../context/SiteContentContext";

export default function AboutPage() {
  const { content } = useSiteContent();
  const skills = content.skillsByCategory.flatMap((group) => group.items);

  return (
    <div className="space-y-8">
      <section className="surface-panel">
        <h1 className="text-3xl font-semibold text-ink">About Me</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted">{content.bio}</p>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold text-ink">Journey</h2>
          <div className="mt-6 space-y-4">
            {content.experience.map((item) => (
              <div
                key={item.id || `${item.title}-${item.subtitle}`}
                className="border-l border-indigo-400/30 pl-4"
              >
                <p className="text-sm text-indigo-600 dark:text-indigo-300">
                  {item.subtitle}
                </p>
                <p className="font-medium text-ink">{item.title}</p>
                <p className="mt-1 text-sm text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-ink">Core Skills</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-line bg-page px-3 py-1 text-sm text-muted"
              >
                {skill}
              </span>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {content.skillsByCategory.map((group) => (
          <Card key={group.category}>
            <p className="text-sm text-indigo-600 dark:text-indigo-300">
              {group.category}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
