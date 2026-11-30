import { NextResponse } from "next/server";
import { getCareers, createCareer } from "@/lib/cms";

export async function GET() {
  try {
    const careers = await getCareers();
    return NextResponse.json({ careers });
  } catch {
    return NextResponse.json(
      { error: "فشل في جلب الوظائف" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const career = await createCareer(body as any);
    return NextResponse.json({ career }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "فشل في إنشاء الوظيفة" },
      { status: 500 }
    );
  }
}
