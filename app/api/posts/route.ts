// app/api/posts/route.ts   ← TEMPORARY DEBUG VERSION
import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import Post from "@/models/Post";
import { getUserFromToken } from "@/lib/auth";

export async function GET() {
  await dbConnect();
  const posts = await Post.find({}).sort({ createdAt: -1 }).lean();
  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  console.log("=== POST /api/posts hit ===");

  // 1. Check raw cookie
  const cookieHeader = req.headers.get("cookie");
  console.log("Raw cookies:", cookieHeader);

  // 2. Try to get user
  const user = await getUserFromToken(req);
  console.log("User from token:", user);

  if (!user) {
    console.log("Unauthorized – no valid user");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await dbConnect();
    console.log("DB connected");

    const body = await req.json();
    console.log("Request body:", body);

    const { title, content, status } = body;

    if (!title?.trim() || !content?.trim()) {
      return NextResponse.json({ error: "Title and content required" }, { status: 400 });
    }

    const post = await Post.create({
      title: title.trim(),
      content,
      status: status || "draft",
      author: user.userId,
    });

    console.log("Post created successfully:", post._id);
    return NextResponse.json(post, { status: 201 });

  } catch (error: any) {
    console.error("Create post error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}