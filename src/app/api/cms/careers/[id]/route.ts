import { NextResponse } from "next/server";
import { updateCareer, deleteCareer } from "@/lib/cms";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const career = await updateCareer(params.id, body as any);
    if (!career) {
      return NextResponse.json({ error: "الوظيفة غير موجودة" }, { status: 404 });
    }
    return NextResponse.json({ career });
  } catch {
    return NextResponse.json(
      { error: "فشل في تحديث الوظيفة" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await deleteCareer(params.id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "فشل في حذف الوظيفة" },
      { status: 500 }
    );
  }
}
