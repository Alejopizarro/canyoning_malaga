import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import Hero from "@/components/hero";
import ExcursionDescription from "@/components/excursion-description";
import OtherActivities from "@/components/other-activities";
import PrivateTourCTA from "@/components/private-tour";
import SeoContentTabs from "@/components/seo-content-tabs";
import TrustindexWidget from "@/components/trustindex-widget";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import CheckAvailabilityButton from "@/components/ui/check-availability-button";
import { getExcursionByPath } from "@/lib/activities";
import { relatedActivities } from "@/lib/related-activities";
import Faqs from "../../activities/components/faqs";
import {
  tajoNegroMetadata,
  tajoNegroFaqs,
  tajoNegroItinerary,
  jsonLdProduct,
  jsonLdTourExperience,
  jsonLdLocalBusiness,
  jsonLdFaq,
  jsonLdBreadcrumb,
} from "./metadata";

export const metadata = tajoNegroMetadata;

const SEO_TABS = [
  {
    id: "tajo-negro-hike",
    label: "Tajo Negro Hike",
    h3: "Tajo Negro Hike: A 3-Hour Circular Route in Sierra Blanca",
    paragraphs: [
      "The Tajo Negro hike is a 6.7 km circular route that starts and ends at Refugio de Juanar, in Ojén. It takes around 3 hours and climbs about 300 metres to the summit of Tajo Negro, at 1,085 metres above sea level.",
      "The trail goes up through chestnut groves, pine forest and old mountain olive trees, passes the Mirador del Macho Montés and reaches the summit. The way down follows a different path past the Mirador del Corzo, so you see new scenery until you are back at the starting point.",
      "It runs all year. In summer we recommend an early morning start to avoid the heat.",
    ],
  },
  {
    id: "la-concha-alternative",
    label: "La Concha Alternative",
    h3: "Tajo Negro or La Concha: Which Marbella Hike Should You Choose?",
    paragraphs: [
      "Choose Tajo Negro if you want a real summit and wide coastal views in half a day. It takes about 3 hours with 300 metres of climbing, has no narrow or exposed ridge crossings and is open to hikers from 8 years old.",
      "Choose La Concha if you want Marbella's most famous peak and you are ready for a longer, more demanding day: 6 hours or more, over 800 metres of climbing and some exposed sections near the top.",
      "Both hikes are in Sierra Blanca and both look out over the Costa del Sol, Gibraltar and the coast of Africa on clear days.",
    ],
  },
  {
    id: "hiking-juanar",
    label: "Hiking from Juanar",
    h3: "Hiking from Refugio de Juanar, 15 Minutes from Marbella",
    paragraphs: [
      "Refugio de Juanar is the main starting point for hikes in Sierra Blanca. It is in the municipality of Ojén, about 15 to 20 minutes by car from central Marbella and Puerto Banús.",
      "The basic forest walks around Juanar are flat and easy. Tajo Negro starts from the same place but is a true intermediate mountain hike, a good next step if you want more of a workout and a summit at the end.",
    ],
  },
];

const ACTIVITY_HIGHLIGHTS = [
  {
    icon: "✅",
    title: "The Ultimate La Concha Alternative",
    description:
      "Enjoy the exact same breathtaking 360º vistas of Marbella, Gibraltar, and Africa with half the exertion and zero technical risk.",
  },
  {
    icon: "✅",
    title: "The Perfect Intermediate Sweet Spot",
    description:
      "Designed for hikers looking for more than a gentle forest walk, but less strenuous than climbing La Concha.",
  },
  {
    icon: "✅",
    title: "360º Panoramic Summit",
    description:
      "Stand atop Tajo Negro (1,085m) for sweeping views of the Mediterranean coastline, Ojén valley, and Sierra Nevada.",
  },
  {
    icon: "✅",
    title: "Varied Mountain Ecosystems",
    description:
      "Trek through chestnut groves, Canary Island pine forests, and ancient mountain olive trees in a manageable 3-hour loop.",
  },
];

const DESCRIPTION_DATA = {
  included: [
    "Certified professional local guide (English & Spanish speaking)",
    "Civil Liability and Accident Insurance coverage",
    "Free photo report taken by your guide",
    "First aid kit & mountain logistical support",
  ],
  whatToBring: [
    "Sturdy hiking shoes or trail running shoes with good tread",
    "Comfortable sportswear adapted to the season",
    "Small backpack with water (at least 1.5L per person)",
    "Sun protection (cap, sunglasses, and sunscreen)",
    "Energy snacks or fruit for the summit break",
  ],
  meetingPoint: {
    location: "Refugio de Juanar Parking Area, Ojén (Málaga).",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Refugio+de+Juanar%2C+Oj%C3%A9n%2C+M%C3%A1laga",
    note: "Please arrive 15 minutes prior to start time for check-in and safety briefing. A 15-minute grace period is provided, after which the tour will commence to maintain schedule integrity.",
  },
  technicalDetails: [
    { label: "Distance", value: "6.7 km circular loop" },
    { label: "Peak altitude", value: "1,085 m" },
    { label: "Elevation gain", value: "±300 m" },
    { label: "Duration", value: "~3 Hours" },
    { label: "Difficulty", value: "Intermediate" },
    { label: "Minimum age", value: "+8 years old" },
    {
      label: "Season",
      value: "All year (early morning starts recommended in summer)",
    },
  ],
};

export default async function Page() {
  const tajoNegro = await getExcursionByPath("hiking", "tajo-negro");

  if (!tajoNegro) {
    notFound();
  }

  const excursionHero = {
    mainImage: tajoNegro.mainImage,
    images: tajoNegro.images,
    title: tajoNegro.title,
    subtitle: tajoNegro.subtitle,
    videoYoutube: tajoNegro.videoYoutube,
    categoryPath: tajoNegro.categoryPath,
    categoryText: tajoNegro.category,
    isMostPopular: tajoNegro.isMostPopular,
    rating: {
      value: tajoNegro.rating.value,
      totalReviews: tajoNegro.rating.reviews,
    },
  };

  const excursionDescription = {
    title: tajoNegro.title,
    category: tajoNegro.category,
    price: tajoNegro.price,
    days: tajoNegro.days,
    minimumAge: tajoNegro.minimumAge,
    ubication: tajoNegro.ubication,
    duration: tajoNegro.duration,
    level: tajoNegro.level,
    specialPrice: tajoNegro.specialPrice,
  };

  const structuredData = [
    jsonLdProduct(tajoNegro.price),
    jsonLdTourExperience(tajoNegro.price),
    jsonLdLocalBusiness,
    jsonLdFaq,
    jsonLdBreadcrumb,
  ];

  return (
    <div className="pt-20">
      {/* JSON-LD Structured Data */}
      {structuredData.map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}

      <Hero excursion={excursionHero} />
      <div className="mx-4">
        <CheckAvailabilityButton />
      </div>
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-x-16 px-4 sm:px-16 py-4 sm:py-8">
        <div className="flex flex-col gap-4">
          <ExcursionDescription excursion={excursionDescription} />

          {/* Introducción */}
          <p className="text-gray-700 leading-relaxed">
            Want La Concha&apos;s legendary 360º coastal views without the
            grueling 6-hour trek or exposed cliff ridges?{" "}
            <strong>Tajo Negro (1,085m)</strong> is Sierra Blanca&apos;s
            best-kept secret—the perfect intermediate hike bridging the gap
            between a casual stroll through Juanar forest and the demanding
            ascent to La Concha peak.
          </p>

          {/* Highlights */}
          <div className="my-4">
            <h4 className="font-semibold text-gray-900 mb-4 text-lg">
              Activity Highlights
            </h4>
            <ul className="space-y-3">
              {ACTIVITY_HIGHLIGHTS.map((highlight) => (
                <li key={highlight.title} className="flex items-start">
                  <span className="text-green-600 font-bold mr-3 text-xl">
                    {highlight.icon}
                  </span>
                  <span className="text-gray-700">
                    <strong>{highlight.title}:</strong> {highlight.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Safety Box - E-E-A-T */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 my-4">
            <h4 className="font-semibold text-green-800 mb-2">
              🛡️ Safety is Our Commitment
            </h4>
            <p className="text-green-700 text-sm">
              All excursions are guided by{" "}
              <strong>certified professional mountain guides</strong> who know
              Sierra Blanca intimately. We prioritize group safety, proper
              pacing, and hydration. Your guide maintains full authority to
              adjust the route to suit the group&apos;s rhythm and weather
              conditions.
            </p>
          </div>

          {/* Accordion con toda la información */}
          <Accordion type="single" collapsible>
            {/* Description */}
            <AccordionItem value="item-1">
              <AccordionTrigger>Description</AccordionTrigger>
              <AccordionContent className="flex flex-col text-gray-600 gap-y-4">
                <h3 className="text-lg font-semibold text-gray-950 my-2">
                  Experience La Concha&apos;s Famous Views on an Accessible
                  3-Hour Hike
                </h3>
                <p>
                  While{" "}
                  <Link
                    href="/hiking/la-concha"
                    title="Guided La Concha hike in Marbella"
                    className="font-medium text-primary underline underline-offset-2"
                  >
                    La Concha peak
                  </Link>{" "}
                  is Marbella&apos;s most famous summit, its 6-hour duration,
                  steep technical climbs, and narrow, exposed ridges make it
                  intimidating for many hikers. On the other hand, the basic
                  walks around Refugio de Juanar can feel a bit too easy for
                  active travelers. <strong>Tajo Negro (1,085 m)</strong> offers
                  the ultimate middle ground.
                </p>
                <p>
                  Starting at the iconic Refugio de Juanar in Ojén (just 15
                  minutes from central Marbella and Puerto Banús), this 3-hour
                  circular trail climbs 300 vertical meters through lush pine
                  forests, shady chestnut groves, and historic mountain olive
                  orchards. As you ascend past the famous{" "}
                  <strong>Mirador del Macho Montés</strong>, the trail leads you
                  safely to the summit of Tajo Negro.
                </p>
                <p>
                  From the peak, you are rewarded with the exact same
                  jaw-dropping <strong>360-degree panoramic view</strong> that
                  made La Concha famous: the glittering Costa del Sol, the Rock
                  of Gibraltar, the Moroccan coastline across the Mediterranean,
                  and the snow-dusted peaks of Sierra Nevada. The descent winds
                  past <strong>Mirador del Corzo</strong>, offering a peaceful,
                  scenic return through the Ojén valley without the physical
                  exhaustion of longer mountain routes.
                </p>
              </AccordionContent>
            </AccordionItem>

            {/* What's Included */}
            <AccordionItem value="item-2">
              <AccordionTrigger>What&apos;s Included</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Includes</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    {DESCRIPTION_DATA.included.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* What to Bring */}
            <AccordionItem value="item-3">
              <AccordionTrigger>What to Bring</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-y-4">
                <ul className="list-disc pl-6 space-y-2">
                  {DESCRIPTION_DATA.whatToBring.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>

            {/* Meeting Point */}
            <AccordionItem value="item-4">
              <AccordionTrigger>Meeting Point</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-y-4">
                <p>
                  <strong>Location:</strong>{" "}
                  {DESCRIPTION_DATA.meetingPoint.location}
                </p>
                <a
                  href={DESCRIPTION_DATA.meetingPoint.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  📍 Open Location in Google Maps
                </a>
                <p className="text-sm text-gray-600 italic">
                  <strong>Important Timetable Note:</strong>{" "}
                  {DESCRIPTION_DATA.meetingPoint.note}
                </p>
              </AccordionContent>
            </AccordionItem>

            {/* Itinerary */}
            <AccordionItem value="item-5">
              <AccordionTrigger>Itinerary</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-y-4">
                <ol className="list-decimal pl-6 space-y-2">
                  {tajoNegroItinerary.map((step) => (
                    <li key={step.title}>
                      <strong>{step.title}:</strong> {step.description}
                    </li>
                  ))}
                </ol>
              </AccordionContent>
            </AccordionItem>

            {/* Technical Details */}
            <AccordionItem value="item-6">
              <AccordionTrigger>Technical Details</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {DESCRIPTION_DATA.technicalDetails.map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-sm text-gray-500">{label}</p>
                      <p className="font-semibold">{value}</p>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        <div id="bokun-section">
          <Script
            src="https://widgets.bokun.io/assets/javascripts/apps/build/BokunWidgetsLoader.js?bookingChannelUUID=b5f48f0c-7b7c-486c-830a-f76ae50e1d7b"
            strategy="lazyOnload"
          />
          <div
            className="bokunWidget"
            data-src="https://widgets.bokun.io/online-sales/b5f48f0c-7b7c-486c-830a-f76ae50e1d7b/experience-calendar/1385273"
          ></div>
          <noscript>Please enable javascript in your browser to book</noscript>
        </div>
      </div>
      <TrustindexWidget />
      <PrivateTourCTA />
      <Faqs faqs={tajoNegroFaqs} />
      <OtherActivities
        activities={relatedActivities(["la-concha", "guadalmina", "kayak-puerto-banus"])}
      />
      <SeoContentTabs tabs={SEO_TABS} />
    </div>
  );
}
