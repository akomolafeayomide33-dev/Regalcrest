"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Info, Play } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import {
  portfolioCategoryPreviews,
  verifiedProperties,
  type PropertyOpportunity,
} from "@/data/properties";
import { FeaturedPropertySpotlight } from "@/components/properties/FeaturedPropertySpotlight";
import { PropertyVideoModal } from "@/components/properties/PropertyVideoModal";
import { Button } from "@/components/ui/Button";
import { FadeIn, ImageReveal } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export function PropertiesShowcaseSection() {
  const [activeVideoProperty, setActiveVideoProperty] =
    useState<PropertyOpportunity | null>(null);

  const hasVerifiedListings = verifiedProperties.length > 0;
  const gridColsClass =
    verifiedProperties.length === 2
      ? "grid-cols-1 lg:grid-cols-2"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="bg-ivory py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <FadeIn className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-navy/12">
          <div className="lg:col-span-7">
            <SectionEyebrow className="mb-5">
              Selected Property Opportunities
            </SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3.35rem] font-normal leading-[1.1] text-navy">
              Explore property opportunities.
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-slate max-w-xl">
              Discover opportunities worth considering, presented with the
              information needed to take the next step.
            </p>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <Button href="/properties" variant="outline-dark">
              <span>View Properties</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>
        </FadeIn>

        {hasVerifiedListings ? (
          verifiedProperties.length === 1 ? (
            <FadeIn className="mt-14">
              <FeaturedPropertySpotlight property={verifiedProperties[0]} />
            </FadeIn>
          ) : (
            /* Multi-Listing Editorial Grid with Video Tour Modal & Full Flyer Display */
            <div className={`mt-14 grid ${gridColsClass} gap-8`}>
              {verifiedProperties.slice(0, 3).map((property) => {
                const isFlyer = property.imageFit === "contain";

                return (
                  <FadeIn
                    key={property.id}
                    className="group bg-white border border-navy/10 flex flex-col"
                  >
                    <div
                      className={`relative aspect-[3/2] overflow-hidden ${
                        isFlyer ? "bg-white border-b border-navy/8" : "bg-ivory-warm"
                      }`}
                    >
                      <Image
                        src={property.image}
                        alt={property.imageAlt}
                        fill
                        sizes={
                          verifiedProperties.length === 2
                            ? "(max-width: 1024px) 100vw, 50vw"
                            : "(max-width: 768px) 100vw, 33vw"
                        }
                        className={
                          isFlyer
                            ? "object-contain object-center"
                            : "object-cover transition-transform duration-700 group-hover:scale-105"
                        }
                      />
                      {property.status && !isFlyer && (
                        <span className="absolute top-4 left-4 bg-navy text-white text-[0.68rem] font-sans uppercase tracking-[0.16em] px-3 py-1.5">
                          {property.status}
                        </span>
                      )}
                      {property.videoSrc && (
                        <button
                          type="button"
                          onClick={() => setActiveVideoProperty(property)}
                          aria-label={`Play property video tour for ${property.title}`}
                          className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-navy/90 text-white px-4 py-2 text-[0.7rem] font-sans font-semibold uppercase tracking-[0.16em] border border-gold/70 hover:bg-gold hover:text-navy-deep transition-colors cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Video Tour</span>
                        </button>
                      )}
                    </div>

                    <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[0.72rem] font-sans uppercase tracking-[0.15em] text-gold-dark">
                          <span>{property.category}</span>
                          <span className="text-slate">{property.reference}</span>
                        </div>
                        <h3 className="mt-2 font-serif text-2xl sm:text-[1.75rem] leading-snug text-navy">
                          {property.title}
                        </h3>
                        <p className="mt-1.5 font-sans text-xs uppercase tracking-[0.11em] text-slate">
                          {property.location}
                        </p>
                        {(property.size || property.titleDocument) && (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {property.size && (
                              <span className="bg-ivory px-2.5 py-1 text-[0.7rem] font-sans font-medium text-navy">
                                {property.size}
                              </span>
                            )}
                            {property.titleDocument && (
                              <span className="bg-ivory px-2.5 py-1 text-[0.7rem] font-sans font-medium text-navy">
                                {property.titleDocument}
                              </span>
                            )}
                          </div>
                        )}
                        <p className="mt-4 font-sans text-sm leading-relaxed text-charcoal/80">
                          {property.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-navy/10 flex items-center justify-between gap-3">
                        <span className="font-serif text-xl sm:text-2xl font-medium text-navy">
                          {property.price || "Upon Direct Enquiry"}
                        </span>
                        <a
                          href={buildWhatsAppUrl(
                            `Hello Regal Crest Realty, I would like information regarding ${property.title} (Ref: ${property.reference}).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:text-gold-dark transition-colors shrink-0"
                        >
                          <span>Enquire</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          )
        ) : (
          <div className="mt-12 space-y-10">
            <FadeIn className="bg-white border border-navy/12 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4 max-w-2xl">
                <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 bg-ivory text-navy shrink-0">
                  <Info className="w-4 h-4 text-gold-dark" />
                </span>
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    Verified Portfolio Standard
                  </p>
                  <p className="mt-1.5 font-sans text-sm sm:text-[0.94rem] leading-relaxed text-charcoal/85">
                    Regal Crest Realty publishes only verified property
                    opportunities. If you have an active requirement, our team
                    is available for a direct private discussion.
                  </p>
                </div>
              </div>
              <div className="shrink-0">
                <Button
                  href={buildWhatsAppUrl(
                    "Hello Regal Crest Realty, I would like to discuss my property requirements directly."
                  )}
                  external
                  variant="primary"
                >
                  <span>Share A Requirement</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {portfolioCategoryPreviews.map((slot, index) => (
                <ImageReveal
                  key={slot.id}
                  delay={0.08 * index}
                  className="bg-white border border-navy/10 flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-ivory-warm overflow-hidden">
                    <Image
                      src={slot.image}
                      alt={slot.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl text-navy">
                      {slot.placeholderTitle}
                    </h3>
                  </div>
                </ImageReveal>
              ))}
            </div>
          </div>
        )}
      </div>

      {activeVideoProperty?.videoSrc && (
        <PropertyVideoModal
          isOpen={Boolean(activeVideoProperty)}
          onClose={() => setActiveVideoProperty(null)}
          title={activeVideoProperty.title}
          location={activeVideoProperty.location}
          videoSrc={activeVideoProperty.videoSrc}
          poster={activeVideoProperty.image}
        />
      )}
    </section>
  );
}
