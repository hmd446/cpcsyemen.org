import { NextResponse } from "next/server";
import {
  getIncidents,
  createIncident,
} from "@/lib/cms";

export async function GET() {
  try {
    const incidents = await getIncidents();
    return NextResponse.json({ incidents });
  } catch (error) {
    return NextResponse.json(
      { error: "فشل في جلب الحالات" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const incident = await createIncident(body as any);
    return NextResponse.json({ incident }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "فشل في إنشاء الحالة" },
      { status: 500 }
    );
  }
}
