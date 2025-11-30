import { NextResponse } from "next/server";
import Post from "@/models/Post";
import { dbConnect } from "@/lib/db";

export async function GET() {
  await dbConnect();
  const posts = await Post.find({ status: "published" })
    .sort({ publishDate: -1 })
    .select("title slug publishDate views");

  return NextResponse.json(posts);
}
