import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  const jobs = await prisma.job.findMany({
    where: { status: "OPEN" },
    include: { owner: { select: { fullName: true, email: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ jobs });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session || session.role !== "JOB_PROVIDER") {
    return NextResponse.json({ error: "Job Providers only." }, { status: 403 });
  }

  const body = await request.json();
  const title = String(body.title ?? "").trim();
  const description = String(body.description ?? "").trim();
  const category = String(body.category ?? "General").trim();
  const location = String(body.location ?? "").trim() || null;
  const budget = String(body.budget ?? "").trim() || null;

  if (!title || !description) {
    return NextResponse.json({ error: "Title and description required." }, { status: 400 });
  }

  const job = await prisma.job.create({
    data: {
      ownerId: session.sub,
      title,
      description,
      category,
      location,
      budget,
    },
  });

  return NextResponse.json({ job }, { status: 201 });
}
