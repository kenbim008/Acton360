import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, setSessionCookie, ensureAdminUser } from "@/lib/auth";
import type { UserRole } from "@prisma/client";

export async function POST(request: Request) {
  try {
    await ensureAdminUser();
    const form = await request.formData();
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    const password = String(form.get("password") ?? "");
    const fullName = String(form.get("fullName") ?? "").trim();
    const role = String(form.get("role") ?? "JOB_PROVIDER") as UserRole;

    if (!email || !password || !fullName) {
      return NextResponse.redirect(
        new URL("/sign-up?error=All+fields+are+required", request.url),
      );
    }

    if (!["JOB_PROVIDER", "SERVICE_PROVIDER"].includes(role)) {
      return NextResponse.redirect(
        new URL("/sign-up?error=Invalid+role", request.url),
      );
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.redirect(
        new URL("/sign-up?error=Email+already+registered", request.url),
      );
    }

    const user = await prisma.user.create({
      data: {
        email,
        fullName,
        role,
        passwordHash: await hashPassword(password),
      },
    });

    await setSessionCookie({
      sub: user.id,
      email: user.email,
      role: user.role,
      fullName: user.fullName,
    });

    return NextResponse.redirect(new URL("/dashboard", request.url));
  } catch {
    return NextResponse.redirect(
      new URL("/sign-up?error=Sign+up+failed", request.url),
    );
  }
}
