import { dbConnect } from "@/lib/db";

export async function GET(req, { params }) {
  await dbConnect();

  const post = await Post.findOneAndUpdate(
    { slug: params.slug, status: "published" },
    { $inc: { views: 1 } },
    { new: true }
  );

  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json(post);
}
