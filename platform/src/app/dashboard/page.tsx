import { redirect } from "next/navigation";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PayButton } from "@/components/PayButton";
import { isStripeConfigured } from "@/lib/stripe";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ paid?: string }>;
}) {
  const session = await getSession();
  if (!session) redirect("/sign-in");
  if (session.role === "ADMIN") redirect("/admin");

  const params = await searchParams;
  const user = await prisma.user.findUnique({
    where: { id: session.sub },
    include: {
      jobs: { orderBy: { createdAt: "desc" }, take: 5 },
      applications: {
        include: { job: true },
        orderBy: { createdAt: "desc" },
        take: 5,
      },
      payments: { orderBy: { createdAt: "desc" }, take: 3 },
    },
  });

  return (
    <SiteShell>
      <div className="mx-auto max-w-4xl px-6 py-14">
        <h1 className="mb-2 text-2xl font-bold text-[#1e5656]">Dashboard</h1>
        <p className="mb-8 text-gray-600">
          Signed in as {session.fullName} ({session.role.replace("_", " ")})
        </p>

        {params.paid === "1" ? (
          <p className="mb-4 rounded border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">
            Payment received. Thank you!
          </p>
        ) : null}

        <div className="mb-8 flex flex-wrap gap-3">
          {session.role === "JOB_PROVIDER" ? (
            <Link
              href="/post-a-job"
              className="rounded bg-[#1e5656] px-5 py-2 text-sm font-semibold text-white"
            >
              Post a Job
            </Link>
          ) : (
            <Link
              href="/find-opportunities"
              className="rounded bg-[#cca043] px-5 py-2 text-sm font-semibold text-[#1e5656]"
            >
              Find Opportunities
            </Link>
          )}
          {isStripeConfigured() ? <PayButton /> : null}
        </div>

        {session.role === "JOB_PROVIDER" && user?.jobs.length ? (
          <section className="mb-8">
            <h2 className="mb-3 font-semibold text-[#1e5656]">Your jobs</h2>
            <ul className="space-y-2">
              {user.jobs.map((job) => (
                <li key={job.id} className="rounded border p-3 text-sm">
                  <strong>{job.title}</strong> — {job.status} — {job.category}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {session.role === "SERVICE_PROVIDER" && user?.applications.length ? (
          <section className="mb-8">
            <h2 className="mb-3 font-semibold text-[#1e5656]">Your applications</h2>
            <ul className="space-y-2">
              {user.applications.map((app) => (
                <li key={app.id} className="rounded border p-3 text-sm">
                  <strong>{app.job.title}</strong> — {app.status}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {user?.payments.length ? (
          <section>
            <h2 className="mb-3 font-semibold text-[#1e5656]">Payments</h2>
            <ul className="space-y-2 text-sm">
              {user.payments.map((p) => (
                <li key={p.id} className="rounded border p-3">
                  ${(p.amountCents / 100).toFixed(2)} — {p.status} — {p.description}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </SiteShell>
  );
}
