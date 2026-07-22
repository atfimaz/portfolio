import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-hot-toast";
import { ImagePlus, Loader2, Plus, Star, X } from "lucide-react";
import Button from "../ui/Button";
import { uploadImage } from "../../services/uploadService";

const MAX_IMAGES = 10;

const projectSchema = z.object({
  title: z.string().min(3, "Title is required"),
  description: z.string().min(10, "Description is required"),
  details: z.string().max(10000, "Details are too long").optional(),
  technologies: z
    .array(z.string().min(1).max(40))
    .max(20, "You can add up to 20 technologies")
    .optional()
    .default([]),
  images: z
    .array(z.string().url("Image URL must be a valid URL"))
    .max(MAX_IMAGES, `You can add up to ${MAX_IMAGES} images`)
    .optional()
    .default([]),
  imageUrl: z
    .string()
    .url("Image URL must be a valid URL")
    .optional()
    .or(z.literal("")),
  githubUrl: z
    .string()
    .url("GitHub URL must be a valid URL")
    .optional()
    .or(z.literal("")),
  liveUrl: z
    .string()
    .url("Live URL must be a valid URL")
    .optional()
    .or(z.literal("")),
});

const buildDefaults = (initialValues) => ({
  ...initialValues,
  details: initialValues.details || "",
  technologies: initialValues.technologies || [],
  images: initialValues.images?.length
    ? initialValues.images
    : initialValues.imageUrl
      ? [initialValues.imageUrl]
      : [],
});

export default function ProjectForm({
  onSubmit,
  initialValues = {},
  submitLabel = "Save",
}) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [urlDraft, setUrlDraft] = useState("");
  const [technologyDraft, setTechnologyDraft] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: buildDefaults(initialValues),
  });

  const images = watch("images") || [];
  const technologies = watch("technologies") || [];

  const setImages = (next) => {
    setValue("images", next, { shouldValidate: true });
  };

  const addTechnology = () => {
    const technology = technologyDraft.trim();
    if (!technology) return;
    if (technologies.some((item) => item.toLowerCase() === technology.toLowerCase())) {
      toast.error("That technology is already added");
      return;
    }
    if (technologies.length >= 20) {
      toast.error("You can add up to 20 technologies");
      return;
    }

    setValue("technologies", [...technologies, technology], {
      shouldValidate: true,
    });
    setTechnologyDraft("");
  };

  const removeTechnology = (technology) => {
    setValue(
      "technologies",
      technologies.filter((item) => item !== technology),
      { shouldValidate: true },
    );
  };

  const handleFileChange = async (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const remaining = MAX_IMAGES - images.length;
    if (remaining <= 0) {
      toast.error(`You can add up to ${MAX_IMAGES} images`);
      event.target.value = "";
      return;
    }

    const selected = files.slice(0, remaining);
    if (selected.length < files.length) {
      toast.error(`Only ${remaining} more image(s) can be added`);
    }

    setUploading(true);

    try {
      const results = await Promise.all(
        selected.map((file) => uploadImage(file)),
      );
      const urls = results.map((result) => result.url);
      setImages([...images, ...urls]);
      toast.success(
        urls.length > 1 ? `${urls.length} images uploaded` : "Image uploaded",
      );
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Unable to upload the image",
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const handleAddUrl = () => {
    const url = urlDraft.trim();
    if (!url) return;

    try {
      new URL(url);
    } catch {
      toast.error("Please enter a valid image URL");
      return;
    }

    if (images.length >= MAX_IMAGES) {
      toast.error(`You can add up to ${MAX_IMAGES} images`);
      return;
    }

    setImages([...images, url]);
    setUrlDraft("");
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const makeCover = (index) => {
    if (index === 0) return;
    const next = [...images];
    const [picked] = next.splice(index, 1);
    next.unshift(picked);
    setImages(next);
  };

  const submit = (values) => {
    const list = values.images || [];
    return onSubmit({ ...values, images: list, imageUrl: list[0] || "" });
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(submit)}>
      <div>
        <input
          className="w-full rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-ink outline-none"
          placeholder="Project title"
          {...register("title")}
        />
        {errors.title ? (
          <p className="mt-2 text-sm text-red-400">{errors.title.message}</p>
        ) : null}
      </div>
      <div>
        <textarea
          className="min-h-32 w-full rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-ink outline-none"
          placeholder="Short project description"
          {...register("description")}
        />
        {errors.description ? (
          <p className="mt-2 text-sm text-red-400">
            {errors.description.message}
          </p>
        ) : null}
      </div>
      <div>
        <textarea
          className="min-h-44 w-full rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-ink outline-none"
          placeholder="Full project details — goals, features, challenges, and your contribution"
          {...register("details")}
        />
        <p className="mt-2 text-xs text-muted">
          This longer description appears on the project details page.
        </p>
        {errors.details ? (
          <p className="mt-2 text-sm text-red-400">{errors.details.message}</p>
        ) : null}
      </div>
      <div className="space-y-3 rounded-2xl border border-line bg-panel p-4">
        <div>
          <p className="text-sm font-medium text-muted">Technologies used</p>
          <p className="mt-1 text-xs text-muted">
            Add frameworks, languages, databases, and tools.
          </p>
        </div>
        {technologies.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1.5 text-sm text-indigo-700 dark:text-indigo-300"
              >
                {technology}
                <button
                  type="button"
                  aria-label={`Remove ${technology}`}
                  onClick={() => removeTechnology(technology)}
                  className="rounded-full p-0.5 transition hover:bg-indigo-500/15"
                >
                  <X size={13} />
                </button>
              </span>
            ))}
          </div>
        ) : null}
        <div className="flex gap-2">
          <input
            value={technologyDraft}
            onChange={(event) => setTechnologyDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === ",") {
                event.preventDefault();
                addTechnology();
              }
            }}
            className="w-full rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-ink outline-none"
            placeholder="e.g. React, Node.js, PostgreSQL"
          />
          <Button
            type="button"
            variant="secondary"
            className="shrink-0"
            onClick={addTechnology}
          >
            <span className="inline-flex items-center gap-1.5">
              <Plus size={15} /> Add
            </span>
          </Button>
        </div>
        {errors.technologies ? (
          <p className="text-sm text-red-400">
            {errors.technologies.message}
          </p>
        ) : null}
      </div>
      <div className="space-y-3 rounded-2xl border border-line bg-panel p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted">Project images</p>
          <p className="text-xs text-muted">
            {images.length}/{MAX_IMAGES} · first image is the cover
          </p>
        </div>

        {images.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {images.map((url, index) => (
              <div
                key={`${url}-${index}`}
                className="group relative overflow-hidden rounded-xl border border-line"
              >
                <img
                  src={url}
                  alt={`Project image ${index + 1}`}
                  className="h-28 w-full object-cover"
                />
                {index === 0 ? (
                  <span className="absolute left-2 top-2 rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-medium text-white">
                    Cover
                  </span>
                ) : null}
                <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/50 opacity-0 transition group-hover:opacity-100">
                  {index !== 0 ? (
                    <button
                      type="button"
                      title="Make cover"
                      onClick={() => makeCover(index)}
                      className="rounded-full bg-white/90 p-2 text-slate-800 hover:bg-white"
                    >
                      <Star size={14} />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    title="Remove image"
                    onClick={() => removeImage(index)}
                    className="rounded-full bg-white/90 p-2 text-red-600 hover:bg-white"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted">
            No images yet. Upload one or more images below.
          </p>
        )}

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
          className="hidden"
          onChange={handleFileChange}
        />
        <div className="flex flex-col gap-3 md:flex-row">
          <Button
            type="button"
            className="md:w-auto"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ? (
              <span className="flex items-center gap-2">
                <Loader2 size={16} className="animate-spin" />
                Uploading...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <ImagePlus size={16} />
                Upload images
              </span>
            )}
          </Button>
          <div className="flex w-full gap-2">
            <input
              className="w-full rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-ink outline-none"
              placeholder="...or paste an image URL"
              value={urlDraft}
              onChange={(event) => setUrlDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  handleAddUrl();
                }
              }}
            />
            <Button
              type="button"
              variant="secondary"
              className="shrink-0"
              onClick={handleAddUrl}
            >
              Add
            </Button>
          </div>
        </div>
        {errors.images ? (
          <p className="text-sm text-red-400">{errors.images.message}</p>
        ) : null}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <input
          className="w-full rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-ink outline-none"
          placeholder="GitHub URL"
          {...register("githubUrl")}
        />
        <input
          className="w-full rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-ink outline-none"
          placeholder="Live URL"
          {...register("liveUrl")}
        />
      </div>
      <Button type="submit" className="w-full" disabled={uploading}>
        {submitLabel}
      </Button>
    </form>
  );
}
