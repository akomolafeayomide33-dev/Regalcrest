/**
 * VERIFIED PROPERTY OPPORTUNITIES REGISTRY
 * ============================================================================
 * Only verified property opportunities supplied directly by Regal Crest Realty
 * are published here. Every listing supports high-resolution photography,
 * official flyers, and edited property videos (`/videos/...`).
 */

export type PropertyCategory =
  | "Residential"
  | "Commercial"
  | "Land & Development"
  | "Investment";

export interface PropertyOpportunity {
  id: string;
  reference: string;
  title: string;
  location: string;
  category: PropertyCategory;
  size?: string;
  titleDocument?: string;
  summary: string;
  fullDescription: string[];
  idealFor?: string;
  highlights: string[];
  price?: string; // Include only when verified
  status?: string; // Include only when verified
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  videoSrc?: string;
}

export const verifiedProperties: PropertyOpportunity[] = [
  {
    id: "lagos-ibadan-4-acres-24-plots",
    reference: "RCR-LD-001",
    title: "4 Acres (24 Plots) — Lagos–Ibadan Expressway Corridor",
    location: "Lagos–Ibadan Expressway Corridor, Ogun State",
    category: "Land & Development",
    size: "4 Acres (24 Plots)",
    titleDocument: "Certificate of Occupancy (C of O)",
    summary:
      "Strategically located along the Lagos–Ibadan Expressway corridor with proximity to Redemption City, Mowe Market, Item 7, Bokku, Christopher University, and FRSC.",
    fullDescription: [
      "Strategically located along the Lagos–Ibadan Expressway corridor, this property enjoys proximity to key landmarks including Redemption City, Mowe Market, Item 7, Bokku, Christopher University and FRSC.",
      "The area benefits from growing commercial, residential, educational and industrial activities, including manufacturing and Chinese-owned business operations within the wider corridor.",
      "A strategic location. A valuable development opportunity.",
    ],
    idealFor:
      "Commercial development, warehousing, logistics, hospitality, residential or mixed-use projects, subject to planning approval.",
    highlights: [
      "Size: 4 Acres (24 Plots of Land)",
      "Price: ₦180 Million per plot",
      "Title: Certificate of Occupancy (C of O)",
      "Landmarks: Redemption City, Mowe Market, Item 7, Bokku, Christopher University & FRSC",
    ],
    price: "₦180M per plot",
    status: "Available",
    image: "/images/land-corridor.jpg",
    imageAlt:
      "Aerial view of prime development landholding along the Lagos–Ibadan Expressway corridor",
    imageFit: "cover",
    videoSrc:
      "/videos/Regal%20Crest%20Realty%20-%2024%20Plots%20Mowe%20Land%20Tour%20(1)-compressed.mp4",
  },
  {
    id: "imedu-nla-residential-plot-redemption-city",
    reference: "RCR-RES-002",
    title: "Residential Plot at the Edge of Redemption City",
    location: "Imedu Nla (Pillar 6, Old Arena Axis), Ogun State",
    category: "Residential",
    size: "500 SQM",
    titleDocument: "Survey Plan · Deed of Assignment · C of O (in process)",
    summary:
      "One of the last remaining residential plots in a fully established residential community just behind Redemption City. Direct allocation only.",
    fullDescription: [
      "Located in Imedu Nla along the Pillar 6, Old Arena Axis, this 500 SQM residential plot sits within a fully established residential community immediately behind Redemption City, Ogun State.",
      "Offered on a direct allocation basis only, supported by a Survey Plan, Deed of Assignment, and Certificate of Occupancy in process.",
    ],
    idealFor:
      "Private family residence or residential build within an established community setting.",
    highlights: [
      "Plot Size: 500 SQM Residential Plot",
      "Price: ₦43,000,000 per plot",
      "Documentation: Survey Plan, Deed of Assignment & C of O in process",
      "Allocation: Direct Allocation Only — Imedu Nla, Pillar 6, Old Arena Axis",
    ],
    price: "₦43M per plot",
    status: "Available",
    image: "/images/imedu-nla-flyer.jpg",
    imageAlt:
      "Regal Crest Realty official flyer for Residential Plot at the Edge of Redemption City, Imedu Nla — ₦43,000,000 per 500 SQM plot",
    imageFit: "contain",
  },
];

/**
 * Clearly labelled architectural preview slots used only if verifiedProperties
 * is empty.
 */
export interface PortfolioCategoryPreview {
  id: string;
  category: PropertyCategory;
  placeholderTitle: string;
  placeholderNote: string;
  image: string;
  imageAlt: string;
}

export const portfolioCategoryPreviews: PortfolioCategoryPreview[] = [
  {
    id: "preview-residential",
    category: "Residential",
    placeholderTitle: "Verified Residential Opportunities",
    placeholderNote:
      "Sample presentation slot — verified residences will be published here once confirmed.",
    image: "/images/service-acquisition.jpg",
    imageAlt: "Architectural preview representing residential real estate category",
  },
  {
    id: "preview-commercial",
    category: "Commercial",
    placeholderTitle: "Verified Commercial Opportunities",
    placeholderNote:
      "Sample presentation slot — verified commercial properties will appear here once confirmed.",
    image: "/images/service-investment.jpg",
    imageAlt: "Architectural preview representing commercial real estate category",
  },
  {
    id: "preview-development",
    category: "Land & Development",
    placeholderTitle: "Verified Land & Development Opportunities",
    placeholderNote:
      "Sample presentation slot — verified land and development briefs will appear here once confirmed.",
    image: "/images/land-corridor.jpg",
    imageAlt: "Architectural preview representing land and development category",
  },
];
