import { ContentPage } from "@/components/ContentPage";

export default function PrivacyPage() {
  return (
    <ContentPage title="Privacy Policy">
      <p>Last updated: 2024</p>
      <p>
        acton360 collects account information (name, email, role) and job-related
        data to operate the marketplace. We do not sell personal information to third
        parties.
      </p>
      <p>
        Payment data is processed by Stripe; we store only transaction references
        required for billing support.
      </p>
    </ContentPage>
  );
}
