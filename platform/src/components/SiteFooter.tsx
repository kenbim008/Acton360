import Link from "next/link";
import { BRAND, FOOTER_SECTIONS, NAV_LINKS } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[#e0e0e0] bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-10">
        <div className="mb-8">
          <p className="text-lg font-bold text-[#1e5656]">{BRAND.domain}</p>
          <p className="text-sm italic text-[#666]">{BRAND.footerTagline}</p>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-[#1e5656]">
              Help &amp; Support
            </h3>
            <ul className="space-y-2 text-sm text-[#444]">
              {FOOTER_SECTIONS.help.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#1e5656]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-[#1e5656]">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-[#444]">
              {FOOTER_SECTIONS.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#1e5656]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-[#1e5656]">
              Legal
            </h3>
            <ul className="space-y-2 text-sm text-[#444]">
              {FOOTER_SECTIONS.legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#1e5656]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-[#1e5656]">
              Follow Us
            </h3>
            <p className="text-sm text-[#888]">none none none none</p>
          </div>
        </div>
        <p className="mt-10 text-xs text-[#888]">© 2024 acton360</p>
      </div>

      <div className="border-t border-[#e8e8e8] bg-[#fafafa] px-6 py-6 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-bold text-[#1e5656]">{BRAND.domain}</p>
            <p className="text-xs italic text-[#666]">{BRAND.footerTagline}</p>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 text-sm font-medium text-[#333]">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-[#1e5656]">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
