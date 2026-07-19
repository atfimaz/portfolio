import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-hot-toast";
import { ImagePlus, Loader2 } from "lucide-react";
import Button from "../ui/Button";
import { uploadImage } from "../../services/uploadService";

const projectSchema = z.object({
  title: z.string().min(3, "Title is required"),
  description: z.string().min(10, "Description is required"),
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

export default function ProjectForm({
  onSubmit,
  initialValues = {},
  submitLabel = "Save",
}) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: initialValues,
  });

  const imageUrl = watch("imageUrl");

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);

    try {
      const result = await uploadImage(file);
      setValue("imageUrl", result.url, { shouldValidate: true });
      toast.success("Image uploaded");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Unable to upload the image",
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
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
          placeholder="Project description"
          {...register("description")}
        />
        {errors.description ? (
          <p className="mt-2 text-sm text-red-400">
            {errors.description.message}
          </p>
        ) : null}
      </div>
      <div className="space-y-3 rounded-2xl border border-line bg-panel p-4">
        <p className="text-sm font-medium text-muted">Project image</p>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="Project preview"
            className="h-40 w-full rounded-xl border border-line object-cover"
          />
        ) : null}
        <input
          ref={fileInputRef}
          type="file"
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
                Upload image
              </span>
            )}
          </Button>
          <input
            className="w-full rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-ink outline-none"
            placeholder="...or paste an image URL"
            {...register("imageUrl")}
          />
        </div>
        {errors.imageUrl ? (
          <p className="text-sm text-red-400">{errors.imageUrl.message}</p>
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
