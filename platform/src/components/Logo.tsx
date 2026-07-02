import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${className}`}>
      <Image
        src={BRAND.logoSrc}
        alt={BRAND.name}
        width={140}
        height={48}
        className="h-10 w-auto object-contain"
        priority
      />
    </Link>
  );
}
