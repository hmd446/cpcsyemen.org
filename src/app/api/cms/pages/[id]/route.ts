import { NextResponse } from "next/server";
import { updatePage, deletePage, getPageById } from "@/lib/cms";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const page = await getPageById(params.id);
    if (!page) {
      return NextResponse.json({ error: "الصفحة غير موجودة" }, { status: 404 });
    }
    return NextResponse.json({ page });
  } catch {
    return NextResponse.json(
      { error: "فشل في جلب الصفحة" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const page = await updatePage(params.id, body as any);
    if (!page) {
      return NextResponse.json({ error: "الصفحة غير موجودة" }, { status: 404 });
    }
    return NextResponse.json({ page });
  } catch {
    return NextResponse.json(
      { error: "فشل في تحديث الصفحة" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await deletePage(params.id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "فشل في حذف الصفحة" },
      { status: 500 }
    );
  }
}
