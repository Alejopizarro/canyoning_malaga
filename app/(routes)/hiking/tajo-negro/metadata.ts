import { Metadata } from "next";
import { activityBreadcrumbJsonLd } from "@/lib/seo";
import {
  jsonLdPostalAddress,
  siteConfig,
  socialUrls,
} from "@/lib/site-config";
import { tajoNegroMainImage } from "@/lib/tajo-negro-images";
import { Faq } from "../../activities/components/faqs";

// ─── SEO Metadata ───────────────────────────────────────────────────────────

const title =
  "Tajo Negro Hiking Tour in Marbella: The Smart Alternative to La Concha Peak";
const description =
  "Looking for La Concha’s iconic 360º views without the grueling 6-hour climb? Hike Tajo Negro in Sierra Blanca (3h, ±300m gain). Book your guided trek from Marbella!";
const url = `${siteConfig.url}/hiking/tajo-negro`;
const mainImage = `${siteConfig.url}${tajoNegroMainImage.src}`;

export const tajoNegroMetadata: Metadata = {
  title,
  description,
  keywords: [
    "tajo negro",
    "tajo negro marbella",
    "tajo negro hike",
    "la concha alternative",
    "hiking marbella",
    "sierra blanca hiking",
    "refugio de juanar hike",
    "hiking ojen",
    "guided hiking malaga",
    "hiking costa del sol",
  ],
  alternates: {
    canonical: url,
  },
  openGraph: {
    title,
    description,
    url,
    siteName: "TUUR Canyoning Malaga",
    type: "website",
    images: [{ url: mainImage, alt: tajoNegroMainImage.alt }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [mainImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// ─── FAQs ───────────────────────────────────────────────────────────────────

export const tajoNegroFaqs: Faq[] = [
  {
    question: "How does Tajo Negro compare to the La Concha hike?",
    answer:
      "Tajo Negro provides very similar 360º coastal and mountain views as La Concha, but in half the time (~3 hours vs 6 hours) and with much less elevation gain (300m vs 800m+). Crucially, Tajo Negro has no narrow or dizzying ridge crossings, making it much safer and more accessible.",
  },
  {
    question: "Is Tajo Negro harder than the standard Juanar forest walks?",
    answer:
      "Yes. While the standard Juanar forest walk is a flat, easy stroll, Tajo Negro is a true intermediate mountain hike with a 300m incline. It is perfect if you want a real workout and summit reward without committing to extreme mountain climbing.",
  },
  {
    question: "How far is the trail from Marbella and Puerto Banús?",
    answer:
      "Refugio de Juanar is approximately 15 to 20 minutes by car from central Marbella, Ojén, and Puerto Banús.",
  },
];

// ─── Itinerary (shown on the page and used in the JSON-LD) ──────────────────

export const tajoNegroItinerary = [
  {
    title: "Welcome & Briefing",
    description:
      "Meet your guide at Refugio de Juanar parking for group check-in and route overview.",
  },
  {
    title: "Forest Ascent",
    description:
      "Begin hiking up through chestnut groves, pine trees, and olive orchards.",
  },
  {
    title: "Macho Montés Viewpoint",
    description:
      "Pause at the iconic lookout as the coastal views begin to open up.",
  },
  {
    title: "Tajo Negro Summit (1,085m)",
    description:
      "Reach the peak, take photos, and enjoy 360º views comparing favorably to La Concha.",
  },
  {
    title: "Corzo Viewpoint & Descent",
    description: "Follow the winding trail down through Ojén valley.",
  },
  {
    title: "Loop Completion",
    description: "Return safely to Refugio de Juanar starting point.",
  },
];

// ─── JSON-LD Structured Data ────────────────────────────────────────────────

const jsonLdName = "Tajo Negro Hiking Tour in Marbella (La Concha Alternative)";
const jsonLdDescription =
  "Guided 3-hour intermediate hike to Tajo Negro peak (1,085m) offering 360º views of Marbella, Gibraltar, and Africa. The perfect alternative to La Concha peak.";

// The price comes from the Google Sheet, so the structured data always
// matches the price shown on the page.
const offer = (price: number) => ({
  "@type": "Offer",
  url,
  priceCurrency: "EUR",
  price: String(price),
  availability: "https://schema.org/InStock",
});

export const jsonLdProduct = (price: number) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: jsonLdName,
  description: jsonLdDescription,
  image: mainImage,
  brand: {
    "@type": "Organization",
    name: "TUUR Adventure Experts",
  },
  offers: offer(price),
});

export const jsonLdTourExperience = (price: number) => ({
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  name: jsonLdName,
  description: jsonLdDescription,
  touristType: ["Adventure", "Hiking", "Nature"],
  offers: offer(price),
  provider: {
    "@type": "TouristInformationCenter",
    name: "TUUR Adventure Experts",
    url: siteConfig.url,
    telephone: siteConfig.phone,
    address: jsonLdPostalAddress,
  },
  itinerary: {
    "@type": "ItemList",
    itemListElement: tajoNegroItinerary.map((step, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${step.title}: ${step.description}`,
    })),
  },
});

export const jsonLdLocalBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "TUUR Canyoning Malaga",
  image: `${siteConfig.url}/logo-tuur.webp`,
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  sameAs: socialUrls,
  address: jsonLdPostalAddress,
  geo: {
    "@type": "GeoCoordinates",
    latitude: 36.5833,
    longitude: -4.9667,
  },
  priceRange: "€€",
};

export const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: tajoNegroFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export const jsonLdBreadcrumb = activityBreadcrumbJsonLd({
  name: "Tajo Negro",
  path: "/hiking/tajo-negro",
  category: { name: "Hiking", categoryPath: "hiking" },
});
