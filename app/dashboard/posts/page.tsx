// app/dashboard/posts/page.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

async function getPosts() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/posts`, {
    cache: "no-store",
  });
  return res.json();
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Posts</h1>
        <Link href="/dashboard/posts/new">
          <Button>New Post</Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post: any) => (
          <Card key={post._id} className="p-6">
            <h3 className="font-semibold text-lg">{post.title}</h3>
            <p className="text-sm text-muted-foreground mt-2">
              {new Date(post.createdAt).toLocaleDateString()} • {post.status}
            </p>
            <div className="mt-4 flex gap-2">
              <Link href={`/dashboard/posts/edit/${post._id}`}>
                <Button size="sm" variant="outline">Edit</Button>
              </Link>
              <form action={`/api/posts/${post._id}`} method="DELETE">
                <Button size="sm" variant="destructive">Delete</Button>
              </form>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}