import { useState } from "react";
import { toast } from "react-hot-toast";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useSiteContent } from "../../context/SiteContentContext";

const emptyPost = {
  title: "",
  category: "",
  excerpt: "",
};

export default function AdminBlogsPage() {
  const { content, setBlogs } = useSiteContent();
  const posts = content.blogs ?? [];
  const [form, setForm] = useState(emptyPost);
  const [showForm, setShowForm] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.excerpt.trim()) {
      toast.error("Title and excerpt are required");
      return;
    }

    const next = [
      {
        id: crypto.randomUUID(),
        title: form.title.trim(),
        category: form.category.trim() || "Article",
        excerpt: form.excerpt.trim(),
        createdAt: new Date().toISOString(),
      },
      ...posts,
    ];

    try {
      await setBlogs(next);
      setForm(emptyPost);
      setShowForm(false);
      toast.success("Blog post created");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to create post");
    }
  };

  const handleDelete = async (id) => {
    try {
      await setBlogs(posts.filter((post) => post.id !== id));
      toast.success("Blog post deleted");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to delete post");
    }
  };

  const inputClass =
    "w-full rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-ink outline-none";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 surface-panel sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Blogs</h1>
          <p className="mt-1 text-sm text-muted">
            Create and organize articles shown on the public blog page.
          </p>
        </div>
        <Button type="button" onClick={() => setShowForm((open) => !open)}>
          {showForm ? "Cancel" : "Create Blog"}
        </Button>
      </div>

      {showForm ? (
        <Card>
          <form className="space-y-3" onSubmit={handleCreate}>
            <input
              className={inputClass}
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Post title"
            />
            <input
              className={inputClass}
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Category"
            />
            <textarea
              className={`${inputClass} min-h-28`}
              name="excerpt"
              value={form.excerpt}
              onChange={handleChange}
              placeholder="Short excerpt"
            />
            <Button type="submit">Publish post</Button>
          </form>
        </Card>
      ) : null}

      {posts.length === 0 ? (
        <Card>
          <p className="text-sm text-muted">
            No blog posts yet. Create your first article.
          </p>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <Card key={post.id}>
              <p className="text-sm text-indigo-300">{post.category}</p>
              <h2 className="mt-2 text-xl font-semibold text-ink">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
              <button
                type="button"
                onClick={() => handleDelete(post.id)}
                className="mt-4 text-sm text-red-400"
              >
                Delete
              </button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
