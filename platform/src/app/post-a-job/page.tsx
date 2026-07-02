import { redirect } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { getSession } from "@/lib/auth";
import { PostJobForm } from "@/components/PostJobForm";
import Link from "next/link";

export default async function PostAJobPage() {
  const session = await getSession();
  if (!session) redirect("/sign-in?error=Sign+in+to+post+a+job");
  if (session.role === "SERVICE_PROVIDER") redirect("/find-opportunities");

  return (
    <SiteShell>
      <div className="px-6 py-14 md:px-10">
        <h1 className="mb-2 text-center text-2xl font-bold text-[#1e5656]">
          Post a Job
        </h1>
        <p className="mb-8 text-center text-gray-600">
          Connect with Local Professionals At No Cost
        </p>
        <PostJobForm />
        <p className="mt-6 text-center text-sm">
          <Link href="/dashboard" className="text-[#1e5656] underline">
            Back to dashboard
          </Link>
        </p>
      </div>
    </SiteShell>
  );
}
