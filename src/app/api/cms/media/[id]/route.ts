import { NextResponse } from "next/server";
import { deleteMedia } from "@/lib/cms";

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await deleteMedia(params.id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "فشل في حذف الوسيط" },
      { status: 500 }
    );
  }
}
