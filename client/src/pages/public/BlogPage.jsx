import Card from "../../components/ui/Card";
import { useSiteContent } from "../../context/SiteContentContext";

export default function BlogPage() {
  const { content } = useSiteContent();
  const posts = content.blogs ?? [];

  return (
    <div className="space-y-8">
      <section className="surface-panel">
        <h1 className="text-3xl font-semibold text-ink">Blog</h1>
        <p className="mt-3 text-muted">
          Notes on frontend development, CMS design, and product engineering.
        </p>
      </section>

      {posts.length === 0 ? (
        <Card>
          <p className="text-sm text-muted">
            No posts yet. Publish your first article from the admin blog page.
          </p>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <Card key={post.id || post.title} className="space-y-3">
              <p className="text-sm text-indigo-600 dark:text-indigo-300">
                {post.category || "Article"}
              </p>
              <h2 className="text-xl font-semibold text-ink">{post.title}</h2>
              <p className="text-sm text-muted">{post.excerpt}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
