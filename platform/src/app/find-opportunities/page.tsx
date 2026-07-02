import { redirect } from "next/navigation";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { getSession } from "@/lib/auth";
import { JobList } from "@/components/JobList";

export default async function FindOpportunitiesPage() {
  const session = await getSession();
  if (!session) redirect("/sign-in?error=Sign+in+to+find+opportunities");
  if (session.role === "JOB_PROVIDER") redirect("/post-a-job");

  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-6 py-14">
        <h1 className="mb-2 text-center text-2xl font-bold text-[#1e5656]">
          Find Opportunities
        </h1>
        <p className="mb-8 text-center text-gray-600">
          Access a wide pool of job opportunities
        </p>
        <JobList />
        <p className="mt-8 text-center text-sm">
          <Link href="/dashboard" className="text-[#1e5656] underline">
            Back to dashboard
          </Link>
        </p>
      </div>
    </SiteShell>
  );
}
