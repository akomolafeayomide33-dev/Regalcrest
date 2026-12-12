import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import { servicesData } from "@/data/content";
import { PageHero } from "@/components/sections/PageHero";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Button } from "@/components/ui/Button";
import { FadeIn, ImageReveal } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Regal Crest Realty's core real estate services: Property Acquisition, Real Estate Advisory, Property Sales and Marketing, and Investment Opportunity Assessment.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Focused real estate representation and advisory."
        description="Every service at Regal Crest Realty is designed to give clients clearer perspective, structured guidance, and dependable execution across significant property decisions."
        image="/images/service-advisory.jpg"
        imageAlt="Private executive advisory lounge overlooking a coastal metropolitan skyline"
      />

      {/* Quick Anchor Navigation Strip */}
      <div className="bg-ivory border-b border-navy/10 sticky top-[68px] sm:top-[74px] z-30">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <nav
            aria-label="Service Sections"
            className="flex items-center gap-6 sm:gap-10 overflow-x-auto py-4 no-scrollbar"
          >
            {servicesData.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="shrink-0 inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal/75 hover:text-navy transition-colors"
              >
                <span className="text-gold-dark font-semibold">
                  {service.number}
                </span>
                <span>{service.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Editorial Alternating Service Sections */}
      <div>
        {servicesData.map((service, index) => {
          const isEven = index % 2 === 1;
          const bgClass = isEven ? "bg-ivory" : "bg-white";
          const whatsappUrl = buildWhatsAppUrl(service.whatsappPrompt);

          return (
            <section
              key={service.id}
              id={service.id}
              className={`${bgClass} py-24 sm:py-32 scroll-mt-32 border-b border-navy/10 last:border-b-0`}
            >
              <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <ImageReveal>
                      <div className="relative aspect-[4/3] w-full bg-ivory-warm overflow-hidden">
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                        />
                      </div>
                    </ImageReveal>
                  </div>

                  {/* Narrative Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <FadeIn>
                      <SectionEyebrow className="mb-5">
                        {`Service ${service.number} · ${service.title}`}
                      </SectionEyebrow>

                      <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.12] text-navy">
                        {service.editorialHeadline}
                      </h2>

                      <div className="mt-6 space-y-4 font-sans text-[0.98rem] sm:text-base leading-[1.82] text-charcoal/85">
                        {service.fullDescription.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>

                      <div className="mt-8 pt-7 border-t border-navy/12">
                        <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-dark mb-4">
                          How This Supports You
                        </p>
                        <ul className="space-y-3">
                          {service.clientValue.map((value) => (
                            <li
                              key={value}
                              className="flex items-start gap-3 font-sans text-sm sm:text-[0.94rem] leading-relaxed text-charcoal/85"
                            >
                              <span className="mt-1 inline-flex items-center justify-center w-4 h-4 rounded-full bg-navy/8 text-navy shrink-0">
                                <Check className="w-2.5 h-2.5" />
                              </span>
                              <span>{value}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-9 flex flex-wrap items-center gap-4">
                        <Button href={whatsappUrl} external variant="primary">
                          <MessageCircle className="w-4 h-4 text-gold" />
                          <span>Enquire About {service.title}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Button>
                        <Button href="/contact" variant="outline-dark">
                          <span>Send A Brief</span>
                        </Button>
                      </div>
                    </FadeIn>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <ClosingCta
        headline="Unsure which service best fits your requirement?"
        supportingCopy="Tell us what you are considering, and we will guide you on the most appropriate way to proceed."
      />
    </>
  );
}
