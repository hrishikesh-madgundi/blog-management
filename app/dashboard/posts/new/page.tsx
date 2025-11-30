// app/dashboard/posts/new/page.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import MDEditor from "@uiw/react-md-editor";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewPostPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSave = async (status: "draft" | "published") => {
    if (!title.trim() || !content.trim()) {
      alert("Title and content are required");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ title, content, status }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Failed to save");
      }

      // THIS IS THE KEY: redirect on client side
      router.push("/dashboard/posts");
      router.refresh(); // forces the list to update immediately
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-10 max-w-6xl">
      <Card className="p-8">
        <h1 className="text-3xl font-bold mb-8">Create New Post</h1>

        <div className="space-y-8">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="My awesome blog post..."
              className="mt-2"
              disabled={loading}
            />
          </div>

          <div>
            <Label>Content</Label>
            <MDEditor
              value={content}
              onChange={(val) => setContent(val || "")}
              preview="live"
              height={500}
              data-color-mode="light"
            />
          </div>

          <div className="flex gap-4">
            <Button
              size="lg"
              variant="outline"
              onClick={() => handleSave("draft")}
              disabled={loading}
            >
              {loading ? "Saving..." : "Save as Draft"}
            </Button>

            <Button
              size="lg"
              onClick={() => handleSave("published")}
              disabled={loading}
            >
              {loading ? "Publishing..." : "Publish Now"}
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => router.push("/dashboard/posts")}
              disabled={loading}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}