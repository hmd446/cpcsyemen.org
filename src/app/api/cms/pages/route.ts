import { NextResponse } from "next/server";
import { getPages, createPage } from "@/lib/cms";

export async function GET() {
  try {
    const pages = await getPages();
    return NextResponse.json({ pages });
  } catch {
    return NextResponse.json(
      { error: "فشل في جلب الصفحات" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const page = await createPage(body as any);
    return NextResponse.json({ page }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "فشل في إنشاء الصفحة" },
      { status: 500 }
    );
  }
}
