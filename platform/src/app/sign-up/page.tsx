import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { getSession } from "@/lib/auth";

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getSession();
  if (session) redirect("/dashboard");
  const params = await searchParams;

  return (
    <SiteShell>
      <div className="mx-auto max-w-md px-6 py-14">
        <h1 className="mb-2 text-2xl font-bold text-[#1e5656]">Sign Up</h1>
        <p className="mb-6 text-sm text-gray-600">
          Join as a Job Provider or Service Provider on acton360.
        </p>
        {params.error ? (
          <p className="mb-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
            {params.error}
          </p>
        ) : null}
        <form action="/api/auth/sign-up" method="post" className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium">Full name</span>
            <input
              name="fullName"
              required
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Email</span>
            <input
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Password</span>
            <input
              name="password"
              type="password"
              required
              minLength={8}
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">I am a</span>
            <select
              name="role"
              required
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
              defaultValue="JOB_PROVIDER"
            >
              <option value="JOB_PROVIDER">Job Provider (seeking services)</option>
              <option value="SERVICE_PROVIDER">Service Provider (offering services)</option>
            </select>
          </label>
          <button
            type="submit"
            className="w-full rounded bg-[#1e5656] py-3 font-semibold text-white hover:bg-[#164444]"
          >
            Create account
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-600">
          Already registered?{" "}
          <Link href="/sign-in" className="font-semibold text-[#1e5656] underline">
            Sign In
          </Link>
        </p>
      </div>
    </SiteShell>
  );
}
