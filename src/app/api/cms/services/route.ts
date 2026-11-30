import { NextResponse } from "next/server";
import { getServices, createService } from "@/lib/cms";

export async function GET() {
  try {
    const services = await getServices();
    return NextResponse.json({ services });
  } catch {
    return NextResponse.json(
      { error: "فشل في جلب الخدمات" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const service = await createService(body as any);
    return NextResponse.json({ service }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "فشل في إنشاء الخدمة" },
      { status: 500 }
    );
  }
}
