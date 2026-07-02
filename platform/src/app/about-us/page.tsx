import { ContentPage } from "@/components/ContentPage";

export default function AboutUsPage() {
  return (
    <ContentPage title="About Us">
      <p>
        Acton360 is a collaboration hub connecting Job Providers with vetted
        Service Providers across healthcare, cleaning, fitness &amp; wellness, and
        more.
      </p>
      <p className="italic text-[#1e5656]">We connect expertise to opportunities.</p>
      <p>
        Our mission is to reduce the time spent searching for credible professionals
        while giving independent service providers access to meaningful opportunities
        and customer ratings that enhance their brand.
      </p>
      <p>{BRAND_COPY}</p>
    </ContentPage>
  );
}

const BRAND_COPY =
  "Whether you need to post a job or find your next client, acton360 aligns expertise with opportunity.";
