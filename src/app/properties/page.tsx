import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { PropertiesPortfolioClient } from "@/components/properties/PropertiesPortfolioClient";
import { ClosingCta } from "@/components/sections/ClosingCta";

export const metadata: Metadata = {
  title: "Properties",
  description:
    "Explore selected property opportunities presented by Regal Crest Realty with clarity and verified information.",
};

export default function PropertiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected Opportunities"
        title="Property opportunities, presented with clarity."
        description="A curated portfolio designed to showcase verified residential, commercial, land, and investment opportunities alongside the information required to take a considered next step."
        image="/images/service-sales.jpg"
        imageAlt="Contemporary residential development illuminated warmly at dusk"
      />
      <PropertiesPortfolioClient />
      <ClosingCta
        headline="Looking for a specific property profile?"
        supportingCopy="Share your location, property type, and timing considerations directly with our advisory team."
      />
    </>
  );
}
