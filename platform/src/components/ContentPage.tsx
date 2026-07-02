import { SiteShell } from "@/components/SiteShell";

export function ContentPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <SiteShell>
      <article className="mx-auto max-w-3xl px-6 py-14 md:px-10">
        <h1 className="mb-6 text-3xl font-bold text-[#1e5656]">{title}</h1>
        <div className="prose prose-slate max-w-none space-y-4 text-[#444] leading-relaxed">
          {children}
        </div>
      </article>
    </SiteShell>
  );
}
