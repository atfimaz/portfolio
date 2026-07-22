import { ArrowRight, Download, Github, Linkedin, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import ProjectCard from "../../components/project/ProjectCard";
import { useSiteContent } from "../../context/SiteContentContext";
import { useProjects } from "../../hooks/useProjects";
import { downloadResume } from "../../utils/resume";

export default function HomePage() {
  const { content } = useSiteContent();
  const { data: projects = [], isLoading } = useProjects();
  const featured = projects.slice(0, 3);

  const handleResumeDownload = async () => {
    try {
      await downloadResume(
        content.resumeUrl,
        `${content.name.replace(/\s+/g, "-").toLowerCase()}-resume.pdf`,
      );
    } catch {
      toast.error("Unable to download resume");
    }
  };

  return (
    <div className="space-y-10">
      <section className="surface-panel grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-sm text-indigo-600 dark:text-indigo-300">
            <Sparkles size={16} /> {content.title}
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {content.tagline}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">{content.bio}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button>
              <Link to="/projects" className="flex items-center gap-2">
                View Projects <ArrowRight size={16} />
              </Link>
            </Button>
            {content.resumeUrl ? (
              <Button variant="secondary" type="button" onClick={handleResumeDownload}>
                <span className="flex items-center gap-2">
                  <Download size={16} /> Download Resume
                </span>
              </Button>
            ) : (
              <Button variant="secondary">
                <Link to="/contact" className="flex items-center gap-2">
                  Get in touch <ArrowRight size={16} />
                </Link>
              </Button>
            )}
          </div>
          <div className="mt-8 flex gap-4 text-muted">
            {content.socials.github ? (
              <a
                href={content.socials.github}
                aria-label="GitHub"
                className="transition hover:text-ink"
                target="_blank"
                rel="noreferrer"
              >
                <Github />
              </a>
            ) : null}
            {content.socials.linkedin ? (
              <a
                href={content.socials.linkedin}
                aria-label="LinkedIn"
                className="transition hover:text-ink"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin />
              </a>
            ) : null}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-emerald-500/10" />
            <div className="relative space-y-4">
              {content.avatarUrl ? (
                <div className="overflow-hidden rounded-2xl border border-line/60 bg-slate-900/40">
                  <img
                    src={content.avatarUrl}
                    alt={content.name}
                    className="h-52 w-full object-cover object-[center_22%] sm:h-56"
                  />
                </div>
              ) : (
                <div className="flex h-56 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-200 to-slate-100 text-5xl font-semibold text-indigo-500 dark:from-slate-800 dark:to-slate-700 dark:text-indigo-300">
                  {content.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </div>
              )}
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-ink">{content.name}</h2>
                <p className="text-sm text-muted">{content.title}</p>
              </div>
              <ul className="space-y-2 text-sm text-muted">
                {content.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Sparkles
                      size={14}
                      className="text-indigo-500 dark:text-indigo-400"
                    />{" "}
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </motion.div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <Card>
          <p className="text-sm text-indigo-600 dark:text-indigo-300">
            Projects shipped
          </p>
          <p className="mt-2 text-3xl font-semibold text-ink">
            {isLoading ? "…" : projects.length}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-indigo-600 dark:text-indigo-300">
            Years building
          </p>
          <p className="mt-2 text-3xl font-semibold text-ink">
            {content.yearsBuilding}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-indigo-600 dark:text-indigo-300">
            Focus areas
          </p>
          <p className="mt-2 text-3xl font-semibold text-ink">
            {content.focusAreas}
          </p>
        </Card>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-ink">Featured projects</h2>
            <p className="mt-2 text-sm text-muted">
              Latest work from your portfolio CMS.
            </p>
          </div>
          <Link
            to="/projects"
            className="text-sm text-indigo-600 transition hover:text-indigo-500 dark:text-indigo-300 dark:hover:text-indigo-200"
          >
            View all
          </Link>
        </div>
        {isLoading ? (
          <p className="text-muted">Loading projects...</p>
        ) : featured.length === 0 ? (
          <Card>
            <p className="text-sm text-muted">
              No projects yet. Add one from the admin dashboard.
            </p>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
