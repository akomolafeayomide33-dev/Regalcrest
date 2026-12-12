import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Privacy Information",
  description: `Privacy and enquiry handling information for ${siteConfig.company.name}.`,
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Privacy"
        title="Privacy Information"
        description={`How ${siteConfig.company.name} handles enquiry information shared through this website.`}
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 sm:px-10 space-y-10 font-sans text-charcoal/85 leading-[1.85]">
          <div className="space-y-4">
            <h2 className="font-serif text-3xl text-navy">
              1. Information You Provide
            </h2>
            <p>
              When you initiate a conversation with {siteConfig.company.name}{" "}
              through WhatsApp, telephone, email, or our website enquiry form,
              you may share contact information and details regarding your
              property requirements. We collect only the information you
              voluntarily choose to provide.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-3xl text-navy">
              2. How Enquiry Information Is Used
            </h2>
            <p>
              Information provided to {siteConfig.company.name} is used solely
              to understand your property needs, respond to your enquiries, and
              deliver requested real estate advisory, acquisition, sales, or
              assessment services. We do not sell client contact details to
              third parties.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-3xl text-navy">
              3. Confidentiality &amp; Discretion
            </h2>
            <p>
              We treat client communications and property briefs with
              professional discretion. Where communication occurs via third-party
              messaging services such as WhatsApp, your use of that platform is
              also governed by that provider&apos;s privacy terms.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-3xl text-navy">
              4. Questions &amp; Updates
            </h2>
            <p>
              If you have questions regarding information you have shared with
              us or wish to request an update or removal of your contact
              details, please reach out through our{" "}
              <Link
                href="/contact"
                className="text-navy underline decoration-gold underline-offset-4 hover:text-gold-dark"
              >
                Contact page
              </Link>
              .
            </p>
          </div>

          <div className="pt-8 border-t border-navy/12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-navy hover:text-gold-dark transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
