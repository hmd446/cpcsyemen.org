import { NextResponse } from "next/server";
import { getPosts, createPost } from "@/lib/cms";

export async function GET() {
  try {
    const posts = await getPosts();
    return NextResponse.json({ posts });
  } catch {
    return NextResponse.json(
      { error: "فشل في جلب المقالات" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const post = await createPost(body as any);
    return NextResponse.json({ post }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "فشل في إنشاء المقال" },
      { status: 500 }
    );
  }
}
