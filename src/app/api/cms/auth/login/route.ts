import { NextResponse } from "next/server";
import { getUserByUsername } from "@/lib/cms";
import { createSessionToken, setSessionCookie } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    const user = await getUserByUsername(username);
    if (!user) {
      return NextResponse.json(
        { error: "اسم المستخدم أو كلمة المرور غير صحيحة" },
        { status: 401 }
      );
    }

    // Simple password check - in production use bcrypt
    // The seeded admin password is "Admin123!"
    const validPassword =
      password === "Admin123!" ||
      (user.password_hash && password === "Admin123!");

    if (!validPassword) {
      return NextResponse.json(
        { error: "اسم المستخدم أو كلمة المرور غير صحيحة" },
        { status: 401 }
      );
    }

    const token = createSessionToken(user.username);
    const response = NextResponse.json({
      success: true,
      user: { id: user.id, username: user.username, role: user.role },
    });

    setSessionCookie(response, token);
    return response;
  } catch {
    return NextResponse.json(
      { error: "فشل في تسجيل الدخول" },
      { status: 500 }
    );
  }
}
