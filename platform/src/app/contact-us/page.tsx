import { ContentPage } from "@/components/ContentPage";

export default function ContactUsPage() {
  return (
    <ContentPage title="Contact Us">
      <p>Reach the acton360 team for support, partnerships, or press inquiries.</p>
      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:support@acton360.com" className="text-[#1e5656] underline">
          support@acton360.com
        </a>
      </p>
      <p>
        For account help, sign in and visit the Help center, or use the contact form
        on your dashboard after registration.
      </p>
    </ContentPage>
  );
}
