import { ContentPage } from "@/components/ContentPage";

const FAQS = [
  {
    q: "Is acton360 free for Job Providers?",
    a: "Yes. Job Providers can connect with local professionals at no cost when posting jobs on the platform.",
  },
  {
    q: "How do Service Providers get jobs?",
    a: "Browse Find Opportunities, apply to open jobs, and build your reputation through customer ratings.",
  },
  {
    q: "How do payments work?",
    a: "Premium subscriptions and platform fees are handled through Stripe when payment integration is configured.",
  },
];

export default function FaqPage() {
  return (
    <ContentPage title="FAQ's">
      {FAQS.map((item) => (
        <div key={item.q}>
          <h2 className="text-lg font-semibold text-[#1e5656]">{item.q}</h2>
          <p>{item.a}</p>
        </div>
      ))}
    </ContentPage>
  );
}
