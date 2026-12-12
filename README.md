# Regal Crest Realty — Corporate Website

Official corporate website for **Regal Crest Realty** (*Property decisions, made with clarity.*), built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide icons.

## Pages

- `/` — Homepage (Cinematic Hero, Company Introduction, Interactive Services Showcase, 4-Stage Approach, Property Opportunities Preview, Why Regal Crest, Closing CTA, Corporate Footer)
- `/about` — About Us (Who We Are, What We Believe, How We Approach Property, Client Engagement Standards)
- `/services` — Services (Property Acquisition, Real Estate Advisory, Property Sales & Marketing, Investment Opportunity Assessment)
- `/properties` — Properties (Category filter + verified opportunities showcase with clearly labelled placeholder state until verified listings are supplied)
- `/contact` — Contact (Direct WhatsApp consultation, verified/placeholder contact channels, and functional enquiry form)
- `/privacy` — Privacy Information

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration Before Going Live

All configurable company details are centralised in **`src/config/siteConfig.ts`**:

1. **Official Logo**: Place your logo files in `public/brand/` and set `siteConfig.brand.hasOfficialLogo = true`.
2. **WhatsApp Number**: Set `siteConfig.contact.whatsappNumber` in international format without `+` or spaces (e.g., `"2348012345678"`).
3. **Telephone, Email, Office Address & Verified Social Links**: Update `siteConfig.contact` and `siteConfig.socialLinks`.
4. **Enquiry Form Endpoint (Optional)**: Set `siteConfig.contact.enquiryFormEndpoint` to a POST endpoint (e.g. Formspree or webhook) if you want direct server submissions. When left empty, the enquiry form formats the brief cleanly and opens WhatsApp directly.
5. **Verified Property Listings**: Add confirmed listings to `verifiedProperties` in `src/data/properties.ts`.

## Production Build & Deployment

```bash
npm run build
npm run start
```

Deploy directly to Vercel, Netlify, or any Node.js hosting platform once the official domain is purchased.
