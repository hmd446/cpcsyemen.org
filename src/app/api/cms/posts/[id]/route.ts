import { NextResponse } from "next/server";
import { updatePost, deletePost } from "@/lib/cms";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const post = await updatePost(params.id, body as any);
    if (!post) {
      return NextResponse.json({ error: "المقال غير موجود" }, { status: 404 });
    }
    return NextResponse.json({ post });
  } catch {
    return NextResponse.json(
      { error: "فشل في تحديث المقال" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await deletePost(params.id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "فشل في حذف المقال" },
      { status: 500 }
    );
  }
}
