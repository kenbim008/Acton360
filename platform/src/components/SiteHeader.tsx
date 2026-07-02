"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { NAV_LINKS } from "@/lib/site";
import type { SessionPayload } from "@/lib/session";

export function SiteHeader({ session }: { session: SessionPayload | null }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-[#e0e0e0] bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-medium text-[#333] md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-[#1e5656]">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {session ? (
            <>
              <Link
                href={session.role === "ADMIN" ? "/admin" : "/dashboard"}
                className="hidden text-sm font-semibold text-[#1e5656] hover:underline sm:inline"
              >
                Dashboard
              </Link>
              <form action="/api/auth/sign-out" method="post">
                <button
                  type="submit"
                  className="rounded border border-[#1e5656] px-4 py-2 text-sm font-semibold text-[#1e5656] transition hover:bg-[#1e5656] hover:text-white"
                >
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <Link
              href="/sign-in"
              className="rounded border border-[#1e5656] px-4 py-2 text-sm font-semibold text-[#1e5656] transition hover:bg-[#1e5656] hover:text-white"
            >
              Sign in
            </Link>
          )}
          <button
            type="button"
            className="rounded border border-gray-300 px-2 py-1 text-sm md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Menu"
          >
            ☰
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-gray-100 px-6 py-3 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-2 text-sm font-medium text-[#333]"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
