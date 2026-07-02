import { ContentPage } from "@/components/ContentPage";
import { WHY_CHOOSE_US } from "@/lib/site";

export default function ValuePropositionPage() {
  return (
    <ContentPage title="Value Proposition">
      <p className="italic text-[#1e5656]">...where expertise aligns with opportunity</p>
      <ul className="list-disc space-y-3 pl-5">
        {WHY_CHOOSE_US.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </ContentPage>
  );
}
