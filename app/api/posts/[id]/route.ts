import { NextResponse } from "next/server";
import Post from "@/models/Post";
import { dbConnect } from "@/lib/db";
import { getUserFromToken } from "@/lib/auth";

export async function DELETE(req: Request, { params }: any) {
  await dbConnect();

  const user = await getUserFromToken(req);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const postId = params.id;

  const deleted = await Post.findOneAndDelete({
    _id: postId,
    author: user.userId,
  });

  if (!deleted) {
    return NextResponse.json({ error: "Not Found or Unauthorized" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
