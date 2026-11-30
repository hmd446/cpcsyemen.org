import { NextResponse } from "next/server";
import { updateService, deleteService } from "@/lib/cms";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const service = await updateService(params.id, body as any);
    if (!service) {
      return NextResponse.json({ error: "الخدمة غير موجودة" }, { status: 404 });
    }
    return NextResponse.json({ service });
  } catch {
    return NextResponse.json(
      { error: "فشل في تحديث الخدمة" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await deleteService(params.id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "فشل في حذف الخدمة" },
      { status: 500 }
    );
  }
}
