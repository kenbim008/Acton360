import { ContentPage } from "@/components/ContentPage";
import Link from "next/link";

export default function HelpCenterPage() {
  return (
    <ContentPage title="Help center">
      <p>Find answers to common questions about acton360.</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <Link href="/faq" className="text-[#1e5656] underline">
            FAQ&apos;s
          </Link>
        </li>
        <li>
          <Link href="/sign-up" className="text-[#1e5656] underline">
            Create an account
          </Link>
        </li>
        <li>
          <Link href="/contact-us" className="text-[#1e5656] underline">
            Contact us
          </Link>
        </li>
      </ul>
    </ContentPage>
  );
}
