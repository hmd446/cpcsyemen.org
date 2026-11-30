import { NextResponse } from "next/server";
import { getIncidents } from "@/lib/cms";

export async function GET() {
  try {
    const incidents = await getIncidents();
    return NextResponse.json({ incidents });
  } catch {
    return NextResponse.json(
      { error: "فشل في جلب الحالات" },
      { status: 500 }
    );
  }
}
