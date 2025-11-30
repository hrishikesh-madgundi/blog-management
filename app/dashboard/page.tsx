// app/dashboard/posts/page.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

async function getPosts() {
  const res = await fetch("http://localhost:3000/api/posts", {  // Fixed URL for dev
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

export default async function PostsPage() {
  let posts = [];
  try {
    posts = await getPosts();
  } catch (err) {
    console.error("Posts fetch error:", err);
    posts = [];
  }

  return (
    <div className="container mx-auto py-10 max-w-6xl">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">My Posts</h1>
        <Link href="/dashboard/posts/new">
          <Button size="lg">+ New Post</Button>
        </Link>
      </div>

      {posts.length === 0 ? (
        <Card className="p-16 text-center border-dashed">
          <p className="text-xl text-muted-foreground">No posts yet. Create your first one!</p>
        </Card>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post: any) => (
            <Card key={post._id} className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="line-clamp-2 text-xl">{post.title}</CardTitle>
                <div className="text-sm text-muted-foreground mt-3">
                  <span className="font-medium">
                    {post.status === "published" ? "Published" : "Draft"}
                  </span>{" "}
                  •{" "}
                  {post.publishDate
                    ? new Date(post.publishDate).toLocaleDateString()
                    : new Date(post.createdAt).toLocaleDateString()}
                  {" • "}
                  {post.views || 0} views
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex gap-3">
                  <Link href={`/dashboard/posts/edit/${post._id}`}>
                    <Button size="sm">Edit</Button>
                  </Link>
                  <form action={`/api/posts/${post._id}`} method="DELETE">
                    <Button size="sm" variant="destructive" type="submit">
                      Delete
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}