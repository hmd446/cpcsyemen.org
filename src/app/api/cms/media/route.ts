import { NextResponse } from "next/server";
import { getMedia, addMedia } from "@/lib/cms";

export async function GET() {
  try {
    const media = await getMedia();
    return NextResponse.json({ media });
  } catch {
    return NextResponse.json(
      { error: "فشل في جلب الوسائط" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const item = await addMedia(body as any);
    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "فشل في إضافة الوسيط" },
      { status: 500 }
    );
  }
}
