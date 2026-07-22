import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useSiteContent } from "../../context/SiteContentContext";

export default function SettingsPage() {
  const { resetContent } = useSiteContent();

  return (
    <div className="space-y-6">
      <div className="surface-panel">
        <h1 className="text-2xl font-semibold text-ink">Settings</h1>
        <p className="mt-2 text-sm text-muted">
          What’s currently wired up in this portfolio CMS.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold text-ink">Active features</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>Auth via Supabase</li>
            <li>Projects CRUD via Express + Prisma</li>
            <li>Image uploads via Cloudinary (`/api/upload`)</li>
            <li>Contact form submissions via `/api/contact`</li>
            <li>Profile, journey, skills, and blogs saved in the database</li>
          </ul>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-ink">Manage content</h2>
          <div className="mt-4 flex flex-col gap-3">
            <Link to="/admin/profile">
              <Button className="w-full">Edit profile & socials</Button>
            </Link>
            <Link to="/admin/journey">
              <Button variant="secondary" className="w-full">
                Edit journey
              </Button>
            </Link>
            <Link to="/admin/skills">
              <Button variant="ghost" className="w-full">
                Edit skills
              </Button>
            </Link>
            <Link to="/admin/projects">
              <Button variant="ghost" className="w-full">
                Manage projects
              </Button>
            </Link>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={async () => {
                try {
                  await resetContent();
                  toast.success("Site content reset to defaults");
                } catch (error) {
                  toast.error(
                    error?.response?.data?.message ||
                      "Unable to reset site content",
                  );
                }
              }}
            >
              Reset profile/skills/blogs to defaults
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
