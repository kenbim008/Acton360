import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const body = await request.json();
  const comment = String(body.comment ?? "").trim();
  const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));

  if (!comment) {
    return NextResponse.json({ error: "Comment required." }, { status: 400 });
  }

  const review = await prisma.review.create({
    data: { authorId: session.sub, comment, rating },
  });

  return NextResponse.json({ review }, { status: 201 });
}
