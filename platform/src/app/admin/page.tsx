import { redirect } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { AdminReviewForm } from "@/components/AdminReviewForm";
import { getSession, ensureAdminUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { seedPlatformData } from "@/lib/seed";

export default async function AdminPage() {
  await ensureAdminUser();
  await seedPlatformData();
  const session = await getSession();
  if (!session) redirect("/sign-in");
  if (session.role !== "ADMIN") redirect("/dashboard");

  const [users, jobs, payments, reviews] = await Promise.all([
    prisma.user.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.job.findMany({
      include: { owner: { select: { email: true, fullName: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.payment.findMany({
      include: { user: { select: { email: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.review.findMany({
      include: { author: { select: { fullName: true } } },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-6 py-14">
        <h1 className="mb-8 text-2xl font-bold text-[#1e5656]">Admin backend</h1>

        <div className="mb-10 grid gap-4 sm:grid-cols-4">
          <Stat label="Subscribers" value={users.length} />
          <Stat label="Jobs" value={jobs.length} />
          <Stat label="Payments" value={payments.length} />
          <Stat label="Reviews" value={reviews.length} />
        </div>

        <AdminReviewForm />

        <section className="mb-10">
          <h2 className="mb-3 font-semibold text-[#1e5656]">Subscriber database</h2>
          <div className="overflow-x-auto rounded border">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-2">Name</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">Role</th>
                  <th className="p-2">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-t">
                    <td className="p-2">{u.fullName}</td>
                    <td className="p-2">{u.email}</td>
                    <td className="p-2">{u.role}</td>
                    <td className="p-2">{u.createdAt.toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="mb-3 font-semibold text-[#1e5656]">Jobs</h2>
          <ul className="space-y-2 text-sm">
            {jobs.map((j) => (
              <li key={j.id} className="rounded border p-3">
                {j.title} — {j.status} — {j.owner.fullName} ({j.owner.email})
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-3 font-semibold text-[#1e5656]">Payments</h2>
          <ul className="space-y-2 text-sm">
            {payments.map((p) => (
              <li key={p.id} className="rounded border p-3">
                ${(p.amountCents / 100).toFixed(2)} {p.status} — {p.user.email}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </SiteShell>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border bg-white p-4 text-center shadow-sm">
      <p className="text-2xl font-bold text-[#1e5656]">{value}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
}
