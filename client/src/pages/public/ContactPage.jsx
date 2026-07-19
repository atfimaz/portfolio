import { Mail, MapPin, Phone } from "lucide-react";
import Card from "../../components/ui/Card";
import ContactForm from "../../components/forms/ContactForm";
import { useSiteContent } from "../../context/SiteContentContext";

export default function ContactPage() {
  const { content } = useSiteContent();

  return (
    <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <Card className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-ink">Contact</h1>
          <p className="mt-3 text-muted">
            Let’s build something thoughtful together. Reach out for
            collaborations, freelance projects, or product conversations.
          </p>
        </div>
        <div className="space-y-4 text-sm text-muted">
          {content.email ? (
            <a
              href={`mailto:${content.email}`}
              className="flex items-center gap-3 transition hover:text-ink"
            >
              <Mail className="text-indigo-500 dark:text-indigo-400" />{" "}
              {content.email}
            </a>
          ) : null}
          {content.phone ? (
            <div className="flex items-center gap-3">
              <Phone className="text-indigo-500 dark:text-indigo-400" />{" "}
              {content.phone}
            </div>
          ) : null}
          {content.location ? (
            <div className="flex items-center gap-3">
              <MapPin className="text-indigo-500 dark:text-indigo-400" />{" "}
              {content.location}
            </div>
          ) : null}
        </div>
      </Card>

      <Card>
        <ContactForm />
      </Card>
    </div>
  );
}
