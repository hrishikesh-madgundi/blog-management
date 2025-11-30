import { headers } from "next/headers";

async function getPublishedPosts() {
  const h = headers();
  const base = `${h.get("x-forwarded-proto") || "http"}://${h.get("host")}`;

  const res = await fetch(`${base}/api/public-posts`);
  return res.json();
}

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <div className="max-w-2xl mx-auto mt-10 space-y-6">
      {posts.map((post) => (
        <a
          key={post._id}
          href={`/blog/${post.slug}`}
          className="block border p-4 rounded-lg"
        >
          <h2 className="text-xl font-bold">{post.title}</h2>
          <p className="text-muted-foreground">Published: {post.publishDate}</p>
        </a>
      ))}
    </div>
  );
}
