import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { approachStages, guidingPrinciples } from "@/data/content";
import { PageHero } from "@/components/sections/PageHero";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { FadeIn, ImageReveal } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Regal Crest Realty's philosophy, approach to real estate decisions, and what clients can expect when engaging with our team.",
};

const clientExpectations = [
  {
    title: "Straightforward Counsel",
    body: "We communicate plainly about opportunities, trade-offs, and the information required before moving forward—avoiding pressure or overstated claims.",
  },
  {
    title: "Respect for Your Time & Privacy",
    body: "Every enquiry is handled with discretion and focus, ensuring discussions remain aligned with your stated objectives and level of readiness.",
  },
  {
    title: "Attention to Information",
    body: "We place emphasis on reviewing relevant property details, suitability, and documentation considerations rather than relying on surface impressions.",
  },
  {
    title: "Structured Coordination",
    body: "From initial brief to transaction next steps, we work to keep communication organised, timely, and clear across every stage of the engagement.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Regal Crest Realty"
        title="A thoughtful approach to real estate."
        description="We exist to help individual buyers, corporate clients, investors, and landowners navigate significant property decisions with clarity, perspective, and professional guidance."
        image="/images/cta-waterfront.jpg"
        imageAlt="Waterfront metropolitan skyline at twilight"
      />

      {/* Section 1: Who We Are */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <FadeIn>
                <SectionEyebrow className="mb-5">Who We Are</SectionEyebrow>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3.1rem] leading-[1.12] text-navy">
                  Built around the belief that clarity belongs at the centre of
                  every property decision.
                </h2>
                <div className="mt-7 space-y-5 font-sans text-[0.98rem] sm:text-base leading-[1.85] text-charcoal/85">
                  <p>
                    Regal Crest Realty is a Nigerian real estate company focused
                    on property acquisition, real estate advisory, property
                    sales and marketing, and investment opportunity assessment.
                  </p>
                  <p>
                    Real estate decisions carry lasting financial, operational,
                    and personal weight. Yet property markets can often feel
                    fragmented, hurried, or opaque. We work to bring structure
                    and composure to that environment—giving clients the space
                    and perspective needed to evaluate opportunities properly.
                  </p>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <ImageReveal>
                <div className="relative aspect-[4/5] w-full bg-ivory-warm">
                  <Image
                    src="/images/philosophy-interior.jpg"
                    alt="Contemporary luxury living space with travertine stone and warm timber architecture"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: What We Believe */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <FadeIn>
                <SectionEyebrow className="mb-5">
                  What We Believe
                </SectionEyebrow>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] leading-[1.12] text-navy">
                  Beyond the property itself lies the decision it represents.
                </h2>
              </FadeIn>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <FadeIn delay={0.08}>
                <p className="font-sans text-base leading-[1.85] text-charcoal/85">
                  A property is never merely walls, land, or square metres. For
                  a family, it may be a long-term home. For an organisation, it
                  may define operational presence. For an investor or landowner,
                  it represents capital stewardship and future positioning.
                </p>
                <p className="mt-5 font-sans text-base leading-[1.85] text-charcoal/85">
                  Because those stakes matter, we reject rushed transactions and
                  unverified promises. Our work is anchored in measured
                  evaluation, respect for accurate information, and calm,
                  dependable representation.
                </p>
              </FadeIn>

              <FadeIn
                delay={0.14}
                className="pt-8 border-t border-navy/12 grid grid-cols-1 sm:grid-cols-2 gap-8"
              >
                {guidingPrinciples.slice(0, 4).map((item) => (
                  <div key={item.number}>
                    <span className="font-sans text-xs font-semibold tracking-[0.2em] text-gold-dark">
                      {item.number}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-slate">
                      {item.description}
                    </p>
                  </div>
                ))}
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: How We Approach Property */}
      <section className="bg-navy text-white py-24 sm:py-32">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <FadeIn className="max-w-2xl mb-16">
            <SectionEyebrow tone="light" className="mb-5">
              How We Approach Property
            </SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3.2rem] leading-[1.1] text-white">
              A disciplined four-stage progression.
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {approachStages.map((stage, idx) => (
              <FadeIn
                key={stage.number}
                delay={0.06 * idx}
                className="border-t border-white/20 pt-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-sans text-xs font-semibold tracking-[0.22em] text-gold">
                    {stage.number}
                  </span>
                  <h3 className="mt-3 font-serif text-3xl text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-4 font-sans text-sm leading-[1.8] text-white/75">
                    {stage.description}
                  </p>
                </div>
                <p className="mt-6 pt-4 border-t border-white/10 font-sans text-[0.72rem] uppercase tracking-[0.16em] text-gold/90">
                  {stage.subtitle}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: What Clients Can Expect */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <FadeIn>
                <SectionEyebrow className="mb-5">
                  Client Engagement
                </SectionEyebrow>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] leading-[1.12] text-navy">
                  What clients can expect when engaging with us.
                </h2>
                <p className="mt-5 font-sans text-base leading-relaxed text-slate">
                  Whether your requirement is immediate or exploratory, our
                  standard of professionalism remains consistent.
                </p>
                <div className="mt-8">
                  <Button href="/services" variant="primary">
                    <span>Explore Our Services</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {clientExpectations.map((item, index) => (
                <FadeIn
                  key={item.title}
                  delay={0.06 * index}
                  className="bg-white border border-navy/10 p-8"
                >
                  <span className="font-sans text-xs font-semibold tracking-[0.2em] text-gold-dark">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-[1.78] text-slate">
                    {item.body}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingCta
        headline="Ready to discuss a property decision?"
        supportingCopy="Connect with Regal Crest Realty to outline your objectives and explore how we can support you."
      />
    </>
  );
}
