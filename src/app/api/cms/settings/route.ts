import { NextResponse } from "next/server";
import { getSettings, saveSettings } from "@/lib/cms";

export async function GET() {
  try {
    const settings = await getSettings();
    return NextResponse.json({ settings });
  } catch {
    return NextResponse.json(
      { error: "فشل في جلب الإعدادات" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    await saveSettings(body as any);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "فشل في حفظ الإعدادات" },
      { status: 500 }
    );
  }
}
