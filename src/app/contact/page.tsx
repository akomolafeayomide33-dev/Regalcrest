import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  buildWhatsAppUrl,
  isWhatsAppConfigured,
  siteConfig,
} from "@/config/siteConfig";
import { PageHero } from "@/components/sections/PageHero";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SocialIcon } from "@/components/ui/SocialIcons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Regal Crest Realty via WhatsApp (+234 814 109 4272), telephone, or a structured property enquiry brief.",
};

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl();
  const hasWhatsApp = isWhatsAppConfigured();

  return (
    <>
      <PageHero
        eyebrow="Contact Regal Crest Realty"
        title="Let's talk about your next property decision."
        description="Whether you are exploring an acquisition, considering a property sale or seeking guidance on an opportunity, we welcome a conversation."
        image="/images/service-advisory.jpg"
        imageAlt="Executive architectural advisory lounge overlooking the city skyline"
      />

      <section className="bg-ivory py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Primary WhatsApp Channel & Direct Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              {/* Primary WhatsApp Card */}
              <FadeIn className="bg-navy text-white p-8 sm:p-10">
                <SectionEyebrow tone="light" className="mb-5">
                  Preferred Enquiry Channel
                </SectionEyebrow>
                <h2 className="font-serif text-3xl sm:text-[2.15rem] leading-tight text-white">
                  Direct WhatsApp Consultation
                </h2>
                <p className="mt-4 font-sans text-sm sm:text-[0.95rem] leading-[1.8] text-white/78">
                  Start an immediate, confidential conversation with Regal Crest
                  Realty on WhatsApp regarding property acquisitions, land
                  opportunities, sales, or advisory requirements.
                </p>

                <div className="mt-7">
                  <Button
                    href={whatsappUrl}
                    external
                    variant="gold"
                    size="lg"
                    className="w-full"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Speak With Us on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Button>
                </div>

                {hasWhatsApp && (
                  <p className="mt-4 font-sans text-xs text-white/70">
                    Direct line:{" "}
                    <span className="text-gold font-medium">
                      {siteConfig.contact.whatsappDisplay ||
                        `+${siteConfig.contact.whatsappNumber}`}
                    </span>
                  </p>
                )}
              </FadeIn>

              {/* Direct Channels Card */}
              <FadeIn
                delay={0.08}
                className="bg-white border border-navy/12 p-8 sm:p-10 space-y-6"
              >
                <h3 className="font-serif text-2xl text-navy pb-4 border-b border-navy/10">
                  Contact Information
                </h3>

                <div className="space-y-5 font-sans text-sm">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 bg-ivory text-navy shrink-0">
                      <Phone className="w-4 h-4 text-gold-dark" />
                    </span>
                    <div>
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-slate">
                        Telephone &amp; WhatsApp
                      </p>
                      {siteConfig.contact.telephone ? (
                        <a
                          href={`tel:${siteConfig.contact.telephone.replace(/\s+/g, "")}`}
                          className="mt-1 block text-base font-medium text-navy hover:text-gold-dark transition-colors"
                        >
                          {siteConfig.contact.telephone}
                        </a>
                      ) : (
                        <p className="mt-1 text-slate">
                          {siteConfig.contact.telephoneDisplayPlaceholder}
                        </p>
                      )}
                    </div>
                  </div>

                  {siteConfig.contact.email && (
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 bg-ivory text-navy shrink-0">
                        <Mail className="w-4 h-4 text-gold-dark" />
                      </span>
                      <div>
                        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-slate">
                          Email
                        </p>
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="mt-1 block text-base text-navy hover:text-gold-dark transition-colors"
                        >
                          {siteConfig.contact.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {siteConfig.contact.officeAddress && (
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 bg-ivory text-navy shrink-0">
                        <MapPin className="w-4 h-4 text-gold-dark" />
                      </span>
                      <div>
                        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-slate">
                          Office Location
                        </p>
                        <p className="mt-1 text-base text-navy leading-relaxed">
                          {siteConfig.contact.officeAddress}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Verified Social Media Channels */}
                {siteConfig.socialLinks.length > 0 && (
                  <div className="pt-6 border-t border-navy/10 space-y-4">
                    <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-slate">
                      Official Social Platforms
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {siteConfig.socialLinks.map((social) => (
                        <a
                          key={social.platform}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-2.5 border border-navy/15 px-3.5 py-2.5 text-navy hover:border-navy hover:bg-navy hover:text-white transition-all duration-200"
                        >
                          <SocialIcon
                            platform={social.platform}
                            className="w-4 h-4 text-gold-dark group-hover:text-gold shrink-0"
                          />
                          <span className="font-sans text-xs font-medium">
                            {social.label}
                          </span>
                        </a>
                      ))}
                    </div>
                    <p className="font-sans text-xs text-slate">
                      Handle:{" "}
                      <span className="font-medium text-navy">
                        @regalcrestrealty
                      </span>
                    </p>
                  </div>
                )}
              </FadeIn>
            </div>

            {/* Right Column: Enquiry Form */}
            <FadeIn delay={0.1} className="lg:col-span-7">
              <EnquiryForm />
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
