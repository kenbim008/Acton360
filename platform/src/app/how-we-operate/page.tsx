import { ContentPage } from "@/components/ContentPage";

export default function HowWeOperatePage() {
  return (
    <ContentPage title="How We Operate">
      <ol className="list-decimal space-y-4 pl-5">
        <li>
          <strong>Job Providers</strong> sign up and post jobs describing the work,
          location, and budget.
        </li>
        <li>
          <strong>Service Providers</strong> browse opportunities and submit proposals
          highlighting their value proposition.
        </li>
        <li>
          Job Providers review applicants, select a professional, and track work
          through completion.
        </li>
        <li>
          Both parties build reputation through ratings and reviews on the platform.
        </li>
      </ol>
      <p>
        Payments for premium features are processed securely through Stripe when
        enabled on your deployment.
      </p>
    </ContentPage>
  );
}
