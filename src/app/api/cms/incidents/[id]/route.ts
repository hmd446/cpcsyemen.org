import { NextResponse } from "next/server";
import { updateIncident, deleteIncident, getIncident } from "@/lib/cms";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const incident = await getIncident(params.id);
    if (!incident) {
      return NextResponse.json({ error: "الحالة غير موجودة" }, { status: 404 });
    }
    return NextResponse.json({ incident });
  } catch {
    return NextResponse.json(
      { error: "فشل في جلب الحالة" },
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
    const incident = await updateIncident(params.id, body as any);
    if (!incident) {
      return NextResponse.json({ error: "الحالة غير موجودة" }, { status: 404 });
    }
    return NextResponse.json({ incident });
  } catch {
    return NextResponse.json(
      { error: "فشل في تحديث الحالة" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await deleteIncident(params.id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "فشل في حذف الحالة" },
      { status: 500 }
    );
  }
}
