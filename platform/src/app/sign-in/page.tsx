import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { getSession } from "@/lib/auth";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getSession();
  if (session) {
    redirect(session.role === "ADMIN" ? "/admin" : "/dashboard");
  }
  const params = await searchParams;

  return (
    <SiteShell>
      <div className="mx-auto max-w-md px-6 py-14">
        <h1 className="mb-6 text-2xl font-bold text-[#1e5656]">Sign In</h1>
        {params.error ? (
          <p className="mb-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
            {params.error}
          </p>
        ) : null}
        <form action="/api/auth/sign-in" method="post" className="space-y-4">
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
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded bg-[#1e5656] py-3 font-semibold text-white hover:bg-[#164444]"
          >
            Sign In
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-600">
          No account?{" "}
          <Link href="/sign-up" className="font-semibold text-[#1e5656] underline">
            Sign Up
          </Link>
        </p>
      </div>
    </SiteShell>
  );
}
