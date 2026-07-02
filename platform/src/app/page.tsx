import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import {
  BRAND,
  WHY_CHOOSE_US,
  POPULAR_SERVICES,
  SERVICE_PROVIDER_BULLETS,
} from "@/lib/site";
import { prisma } from "@/lib/prisma";
import { seedPlatformData } from "@/lib/seed";

export default async function HomePage() {
  await seedPlatformData();
  const reviews = await prisma.review.findMany({
    include: { author: { select: { fullName: true } } },
    orderBy: { createdAt: "desc" },
    take: 12,
  });

  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-[#1e5656] px-6 py-16 text-center text-white md:px-10 md:py-20">
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rotate-45 bg-[#cca043] opacity-80"
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <h1 className="mb-5 text-3xl font-bold md:text-[2.8rem]">
            Welcome to {BRAND.domain}
          </h1>
          <p className="mb-4 text-xl italic text-[#e0f2f1]">{BRAND.tagline}</p>
          <p className="mb-8 text-lg leading-relaxed opacity-90">
            Acton360 is a collaboration hub for anyone seeking services (i.e. Job
            Providers) and those who provide these services (Service Providers).
          </p>
          <Link
            href="/sign-up"
            className="mb-12 inline-block rounded border-2 border-white px-10 py-3 font-bold transition hover:bg-white hover:text-[#1e5656]"
          >
            Sign Up
          </Link>
        </div>
        <div className="relative z-10 mx-auto max-w-[720px]">
          <div className="relative overflow-hidden rounded-lg pb-[56.25%] shadow-2xl">
            <iframe
              className="absolute inset-0 h-full w-full border-0"
              src={BRAND.youtubeEmbedUrl}
              title={BRAND.youtubeTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="bg-[#fcfcfc] px-6 py-14 text-center md:px-10">
        <h2 className="mb-8 text-2xl font-bold text-[#1e5656]">Why Choose Us?</h2>
        <ul className="mx-auto max-w-xl space-y-5 text-left text-lg text-[#444]">
          {WHY_CHOOSE_US.map((item) => (
            <li key={item} className="relative pl-9 leading-snug">
              <span className="absolute left-1 top-0 text-xl font-bold text-[#cca043]">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-[#e8e8e8] bg-white px-6 py-14 md:px-10">
        <p className="mb-2 text-center text-sm font-bold uppercase tracking-wider text-[#cca043]">
          FOR JOB PROVIDERS
        </p>
        <h2 className="mb-4 text-center text-2xl font-bold text-[#1e5656] md:text-3xl">
          Connect with Local Professionals At No Cost
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-center text-[#555] leading-relaxed">
          Stop the hassle of calling around—acton360 sends professionals to your
          inbox. Work with the largest network of independent professionals and
          get things done.
        </p>
        <div className="text-center">
          <Link
            href="/post-a-job"
            className="inline-block rounded bg-[#1e5656] px-8 py-3 font-semibold text-white hover:bg-[#164444]"
          >
            Post a Job
          </Link>
        </div>
        <h3 className="mt-14 text-center text-xl font-bold text-[#1e5656]">
          Popular Services
        </h3>
        <div className="mx-auto mt-6 flex max-w-lg flex-wrap justify-center gap-4">
          {POPULAR_SERVICES.map((service) => (
            <span
              key={service}
              className="rounded-full border border-[#1e5656]/20 bg-[#f0f7f7] px-5 py-2 text-sm font-medium text-[#1e5656]"
            >
              {service}
            </span>
          ))}
        </div>
      </section>

      <section className="bg-[#f8fafa] px-6 py-14 md:px-10">
        <p className="mb-2 text-center text-sm font-bold uppercase tracking-wider text-[#cca043]">
          FOR SERVICE PROVIDERS
        </p>
        <h2 className="mb-4 text-center text-2xl font-bold text-[#1e5656] md:text-3xl">
          Access a wide pool of job opportunities
        </h2>
        <ul className="mx-auto mb-8 max-w-2xl space-y-3 text-center text-[#555]">
          {SERVICE_PROVIDER_BULLETS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="text-center">
          <Link
            href="/find-opportunities"
            className="inline-block rounded bg-[#cca043] px-8 py-3 font-semibold text-[#1e5656] hover:opacity-90"
          >
            Find Opportunities
          </Link>
        </div>
      </section>

      <section className="px-6 py-14 md:px-10">
        <h2 className="mb-10 text-center text-2xl font-bold text-[#1e5656]">
          Customer Reviews
        </h2>
        {reviews.length === 0 ? (
          <p className="text-center text-gray-500">
            Reviews from the acton360 community will appear here.
          </p>
        ) : (
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="rounded-xl border border-[#e0e0e0] bg-white p-6 shadow-sm"
              >
                <p className="mb-4 text-[#444] leading-relaxed">
                  &ldquo;{review.comment}&rdquo;
                </p>
                <p className="font-semibold text-[#1e5656]">{review.author.fullName}</p>
                <p className="mt-2 text-[#cca043]">{"★".repeat(review.rating)}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </SiteShell>
  );
}
