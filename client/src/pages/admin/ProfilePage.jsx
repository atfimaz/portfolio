import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { FileText } from "lucide-react";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useSiteContent } from "../../context/SiteContentContext";
import { uploadImage } from "../../services/uploadService";
import { downloadResume } from "../../utils/resume";

function buildForm(content) {
  return {
    name: content.name,
    brand: content.brand,
    title: content.title,
    tagline: content.tagline,
    bio: content.bio,
    location: content.location,
    email: content.email,
    phone: content.phone,
    resumeUrl: content.resumeUrl,
    avatarUrl: content.avatarUrl,
    yearsBuilding: content.yearsBuilding,
    focusAreas: content.focusAreas,
    highlights: (content.highlights || []).join("\n"),
    github: content.socials?.github || "",
    linkedin: content.socials?.linkedin || "",
  };
}

export default function ProfilePage() {
  const { content, updateContent, saving, loading } = useSiteContent();
  const [form, setForm] = useState(() => buildForm(content));
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);

  useEffect(() => {
    if (loading) return;
    setForm(buildForm(content));
    // Sync the form once after content finishes loading from the API.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleAvatarUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadingAvatar(true);
    try {
      const result = await uploadImage(file);
      setForm((current) => ({ ...current, avatarUrl: result.url }));
      await updateContent({ avatarUrl: result.url });
      toast.success("Avatar uploaded");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to upload avatar");
    } finally {
      setUploadingAvatar(false);
      event.target.value = "";
    }
  };

  const handleResumeUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      toast.error("Please upload a PDF resume");
      event.target.value = "";
      return;
    }

    setUploadingResume(true);
    try {
      const result = await uploadImage(file);
      const resumeUrl = result.downloadUrl || result.url;
      setForm((current) => ({ ...current, resumeUrl }));
      await updateContent({ resumeUrl });
      toast.success("Resume uploaded — download is ready on all devices");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to upload resume");
    } finally {
      setUploadingResume(false);
      event.target.value = "";
    }
  };

  const handleSave = async (event) => {
    event.preventDefault();

    try {
      await updateContent({
        name: form.name.trim(),
        brand: form.brand.trim(),
        title: form.title.trim(),
        tagline: form.tagline.trim(),
        bio: form.bio.trim(),
        location: form.location.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        resumeUrl: form.resumeUrl.trim(),
        avatarUrl: form.avatarUrl.trim(),
        yearsBuilding: form.yearsBuilding.trim(),
        focusAreas: form.focusAreas.trim(),
        highlights: form.highlights
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
        socials: {
          github: form.github.trim(),
          linkedin: form.linkedin.trim(),
        },
      });
      toast.success("Profile saved");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to save profile");
    }
  };

  const busy = uploadingAvatar || uploadingResume || saving;

  return (
    <div className="space-y-6">
      <div className="surface-panel">
        <h1 className="text-2xl font-semibold text-ink">Profile</h1>
        <p className="mt-2 text-sm text-muted">
          Manage your portfolio identity, resume PDF, biography, and social
          links. Changes appear on the public site immediately.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <Card>
          {form.avatarUrl ? (
            <div className="overflow-hidden rounded-2xl border border-line/60 bg-slate-900/40">
              <img
                src={form.avatarUrl}
                alt={form.name}
                className="h-40 w-full object-cover object-[center_22%]"
              />
            </div>
          ) : (
            <div className="flex h-32 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-emerald-500/10 text-3xl font-semibold text-indigo-500 dark:text-indigo-300">
              {form.name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)}
            </div>
          )}
          <div className="mt-4 space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-ink">{form.name}</h2>
              <p className="mt-1 text-sm text-muted">{form.title}</p>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm text-muted">Upload avatar</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                disabled={busy}
                className="block w-full text-sm text-muted file:mr-3 file:rounded-full file:border-0 file:bg-indigo-600 file:px-4 file:py-2 file:text-sm file:text-white"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-muted">
                Upload resume (PDF)
              </span>
              <input
                type="file"
                accept="application/pdf"
                onChange={handleResumeUpload}
                disabled={busy}
                className="block w-full text-sm text-muted file:mr-3 file:rounded-full file:border-0 file:bg-indigo-600 file:px-4 file:py-2 file:text-sm file:text-white"
              />
            </label>
            {form.resumeUrl ? (
              <div className="rounded-2xl border border-line bg-page p-3 text-sm text-muted">
                <div className="flex items-center gap-2 text-ink">
                  <FileText size={16} /> Resume ready
                </div>
                <button
                  type="button"
                  className="mt-2 text-indigo-600 dark:text-indigo-300"
                  onClick={() =>
                    downloadResume(
                      form.resumeUrl,
                      `${form.name.replace(/\s+/g, "-").toLowerCase()}-resume.pdf`,
                    )
                  }
                >
                  Test download
                </button>
              </div>
            ) : null}
          </div>
        </Card>

        <Card className="space-y-3">
          <input
            className="field-input"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full name"
          />
          <input
            className="field-input"
            name="brand"
            value={form.brand}
            onChange={handleChange}
            placeholder="Brand / navbar label"
          />
          <input
            className="field-input"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Role / title"
          />
          <input
            className="field-input"
            name="tagline"
            value={form.tagline}
            onChange={handleChange}
            placeholder="Homepage tagline"
          />
          <textarea
            className="field-input min-h-28"
            name="bio"
            value={form.bio}
            onChange={handleChange}
            placeholder="Bio"
          />
          <div className="grid gap-3 md:grid-cols-2">
            <input
              className="field-input"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
            />
            <input
              className="field-input"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone (optional)"
            />
          </div>
          <input
            className="field-input"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Location"
          />
          <div className="grid gap-3 md:grid-cols-2">
            <input
              className="field-input"
              name="yearsBuilding"
              value={form.yearsBuilding}
              onChange={handleChange}
              placeholder="Years building"
            />
            <input
              className="field-input"
              name="focusAreas"
              value={form.focusAreas}
              onChange={handleChange}
              placeholder="Focus areas"
            />
          </div>
          <input
            className="field-input"
            name="github"
            value={form.github}
            onChange={handleChange}
            placeholder="GitHub URL"
          />
          <input
            className="field-input"
            name="linkedin"
            value={form.linkedin}
            onChange={handleChange}
            placeholder="LinkedIn URL"
          />
          <textarea
            className="field-input min-h-24"
            name="highlights"
            value={form.highlights}
            onChange={handleChange}
            placeholder="Highlights (one per line)"
          />
          <Button type="submit" className="w-full" disabled={busy}>
            Save profile
          </Button>
        </Card>
      </form>
    </div>
  );
}
