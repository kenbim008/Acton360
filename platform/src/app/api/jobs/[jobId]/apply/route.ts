import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

interface Params {
  params: Promise<{ jobId: string }>;
}

export async function POST(request: Request, { params }: Params) {
  const session = await getSession();
  if (!session || session.role !== "SERVICE_PROVIDER") {
    return NextResponse.json({ error: "Service Providers only." }, { status: 403 });
  }

  const { jobId } = await params;
  const body = await request.json().catch(() => ({}));
  const message = String(body.message ?? "").trim() || null;

  try {
    const application = await prisma.jobApplication.create({
      data: { jobId, userId: session.sub, message },
    });
    return NextResponse.json({ application }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Already applied or job not found." }, { status: 400 });
  }
}
