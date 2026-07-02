import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyPassword, setSessionCookie, ensureAdminUser } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    await ensureAdminUser();
    const form = await request.formData();
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    const password = String(form.get("password") ?? "");

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return NextResponse.redirect(
        new URL("/sign-in?error=Invalid+email+or+password", request.url),
      );
    }

    await setSessionCookie({
      sub: user.id,
      email: user.email,
      role: user.role,
      fullName: user.fullName,
    });

    const dest = user.role === "ADMIN" ? "/admin" : "/dashboard";
    return NextResponse.redirect(new URL(dest, request.url));
  } catch {
    return NextResponse.redirect(
      new URL("/sign-in?error=Sign+in+failed", request.url),
    );
  }
}
