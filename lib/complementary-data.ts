// lib/complementary-data.ts

import { Excursion } from "./activities";
import {
  eBikeMarbellaImages,
  eBikeMarbellaMainImage,
} from "./e-bike-marbella-images";
import { tajoNegroImages, tajoNegroMainImage } from "./tajo-negro-images";

type ComplementaryData = Omit<
  Excursion,
  | "id"
  | "slug"
  | "title"
  | "price"
  | "isMostPopular"
  | "isTop3"
  | "linkBokun"
  | "linkFotos"
  | "linkDescripcion"
>;

export const complementaryData: Record<string, ComplementaryData> = {
  // ==================== CANYONING ====================
  guadalmina: {
    subtitle:
      "Benahavís Canyoning: Canyon of the Angosturas in Guadalmina River Walk Guided Adventure",
    description:
      "Perfect canyoning descent for beginners. Close to Marbella, ideal for families. Available all year round. Fun guaranteed!",
    videoYoutube: "https://www.youtube.com/watch?v=S3E0cKEYCSQ",
    days: "Every day!",
    mainImage: {
      src: "/guadalmina-1.webp",
      alt: "Guadalmina canyoning group resting on the rocks before a waterfall abseil",
    },
    images: [
      {
        src: "/guadalmina-2.webp",
        alt: "Abseiling through a narrow water-filled canyon passage in Guadalmina, Benahavís",
      },
      {
        src: "/guadalmina-3.webp",
        alt: "Looking up at the towering rock walls of the Guadalmina canyon near Benahavís",
      },
      {
        src: "/guadalmina-4.webp",
        alt: "Guide jumping into a natural pool during a Benahavís canyoning excursion",
      },
      {
        src: "/guadalmina-5.webp",
        alt: "Swimming through a natural cave section of the Guadalmina canyoning route",
      },
      {
        src: "/guadalmina-6.webp",
        alt: "Teenager sliding down a natural rock waterslide on the Guadalmina canyoning tour",
      },
      {
        src: "/guadalmina-7.webp",
        alt: "Kids laughing under a waterfall on a family-friendly Benahavís canyoning trip",
      },
      {
        src: "/guadalmina-8.webp",
        alt: "Guide and group swimming through the green waters of the Guadalmina canyon",
      },
      {
        src: "/guadalmina-9.webp",
        alt: "Group scrambling over boulders through the Guadalmina canyon near Benahavís",
      },
      {
        src: "/guadalmina-10.webp",
        alt: "Group celebrating the end of a Guadalmina canyoning adventure by the river bridge",
      },
    ],
    specialPrice: "Special Open Group Price: Every Day!",
    isOffer: false,
    rating: { value: 4.8, reviews: 2087 },
    level: "easy",
    ubication: "Marbella, Málaga",
    duration: 3,
    minimumAge: 12,
    maxAge: 60,
    province: "Málaga",
    category: "Canyoning",
    categoryPath: "canyoning",
    isDisponible: true,
  },

  "rio-verde": {
    subtitle:
      "Rio Verde Canyoning: Turquoise Water Jumps Near Granada & Málaga",
    description:
      "One of the best canyons in Andalusia. Turquoise waters, optional jumps and rappelling. Fun guaranteed.",
    videoYoutube: "https://www.youtube.com/watch?v=MdOs7KoTGMw",
    days: "From April 1st to October 31th",
    mainImage: {
      src: "/rio-verde-1.webp",
      alt: "Rio Verde canyon - One of the best canyons in Andalusia",
    },
    images: [
      {
        src: "/rio-verde-2.webp",
        alt: "Rio Verde canyon - Turquoise waters in rio verde canyon",
      },
      {
        src: "/rio-verde-3.webp",
        alt: "Rio Verde canyon - Rappelling down a waterfall in rio verde canyon",
      },
      {
        src: "/rio-verde-4.webp",
        alt: "Rio Verde canyon - Jumping into a natural pool in rio verde canyon",
      },
      {
        src: "/rio-verde-5.webp",
        alt: "Rio Verde canyon - Sliding down a natural water slide in rio verde canyon",
      },
      {
        src: "/rio-verde-6.webp",
        alt: "Rio Verde canyon - Beautiful landscapes in rio verde canyon",
      },
      {
        src: "/rio-verde-7.webp",
        alt: "Rio Verde canyon - Adventurers in rio verde canyon",
      },
      {
        src: "/rio-verde-8.webp",
        alt: "Rio Verde canyon - Crystal clear waters in rio verde canyon",
      },
      {
        src: "/rio-verde-9.webp",
        alt: "Rio Verde canyon - Nature in rio verde canyon",
      },
      {
        src: "/rio-verde-10.webp",
        alt: "Rio Verde canyon - Canyon walls in rio verde canyon",
      },
    ],
    isOffer: false,
    rating: { value: 4, reviews: 5 },
    level: "moderate",
    specialPrice: "Open Group Price: Every Wed & Fri from June to September.",
    province: "Granada",
    duration: 4.5,
    ubication: "Otivar, Granada",
    minimumAge: 9,
    category: "Canyoning",
    categoryPath: "canyoning",
    isDisponible: true,
  },

  zarzalones: {
    subtitle:
      "Conquer Zarzalones: The 21m Waterfall Canyoning Near Marbella & Málaga",
    description:
      "Experience the thrill of Zarzalones canyon with its impressive 21m waterfall. Perfect for adventure seekers near Marbella & Málaga.",
    videoYoutube: "",
    days: "Thursday",
    mainImage: {
      src: "/zarzalones-1.webp",
      alt: "Zarzalones canyon - The 21m Waterfall Canyoning Near Marbella & Málaga",
    },
    images: [
      {
        src: "/zarzalones-2.webp",
        alt: "Zarzalones canyon - The 21m Waterfall Canyoning Near Marbella & Málaga",
      },
      {
        src: "/zarzalones-4.webp",
        alt: "Zarzalones canyon - Jumping into a natural pool in zarzalones canyon",
      },
      {
        src: "/zarzalones-5.webp",
        alt: "Zarzalones canyon - Sliding down a natural water slide in zarzalones canyon",
      },
      {
        src: "/zarzalones-6.webp",
        alt: "Zarzalones canyon - Beautiful landscapes in zarzalones canyon",
      },
      {
        src: "/zarzalones-8.webp",
        alt: "Zarzalones canyon - Crystal clear waters in zarzalones canyon",
      },
      {
        src: "/zarzalones-9.webp",
        alt: "Zarzalones canyon - Nature in zarzalones canyon",
      },
      {
        src: "/zarzalones-10.webp",
        alt: "Zarzalones canyon - Canyon walls in zarzalones canyon",
      },
      {
        src: "/zarzalones-11.webp",
        alt: "Zarzalones canyon - Canyon walls in zarzalones canyon",
      },
      {
        src: "/zarzalones-12.webp",
        alt: "Zarzalones canyon - Canyon walls in zarzalones canyon",
      },
      {
        src: "/zarzalones-13.webp",

        alt: "Zarzalones canyon - Canyon walls in zarzalones canyon",
      },
    ],
    isOffer: false,
    rating: { value: 4.9, reviews: 100 },
    level: "moderate",
    province: "Málaga",
    specialPrice: "Open Group Price: Every Tue & Thu from June to August.",
    duration: 4,
    minimumAge: 9,
    maxAge: 60,
    ubication: "Yunquera, Málaga",
    category: "Canyoning",
    categoryPath: "canyoning",
    isDisponible: true,
  },

  "rio-verde-xpro": {
    subtitle: "Private Full Pitch Rio Verde Canyoning with Transfer Included",
    description:
      "Advanced version of Rio Verde. Pure adrenaline with higher jumps and technical rappelling. For experienced adventurers.",
    videoYoutube: "",
    days: "All year",
    mainImage: {
      src: "/rio-verde-xpro-1.webp",
      alt: "Rio Verde canyon - One of the best canyons in Andalusia",
    },
    images: [
      {
        src: "/rio-verde-xpro-2.webp",
        alt: "Rio Verde canyon - Turquoise waters in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-3.webp",
        alt: "Rio Verde canyon - Rappelling down a waterfall in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-4.webp",
        alt: "Rio Verde canyon - Jumping into a natural pool in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-5.webp",
        alt: "Rio Verde canyon - Sliding down a natural water slide in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-6.webp",
        alt: "Rio Verde canyon - Beautiful landscapes in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-7.webp",
        alt: "Rio Verde canyon - Adventurers in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-8.webp",
        alt: "Rio Verde canyon - Crystal clear waters in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-9.webp",
        alt: "Rio Verde canyon - Nature in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-10.webp",
        alt: "Rio Verde canyon - Canyon walls in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-11.webp",
        alt: "Rio Verde canyon - Canyon walls in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-12.webp",
        alt: "Rio Verde canyon - Canyon walls in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-13.webp",
        alt: "Rio Verde canyon - Canyon walls in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-14.webp",
        alt: "Rio Verde canyon - Canyon walls in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-15.webp",
        alt: "Rio Verde canyon - Canyon walls in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-16.webp",
        alt: "Rio Verde canyon - Canyon walls in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-17.webp",
        alt: "Rio Verde canyon - Canyon walls in rio verde canyon",
      },
      {
        src: "/rio-verde-xpro-18.webp",
        alt: "Rio Verde canyon - Canyon walls in rio verde canyon",
      },
    ],
    isOffer: false,
    rating: { value: 5, reviews: 2 },
    level: "advanced",
    province: "Granada",
    duration: 7,
    minimumAge: 15,
    ubication: "Otivar, Granada",
    category: "Canyoning",
    specialPrice:
      "Private Experience! Price depends on group size. Transfer included.",
    categoryPath: "canyoning",
    isDisponible: true,
  },

  "sima-del-diablo": {
    subtitle: "Sima del Diablo in Málaga: a canyon for all ages",
    description:
      "Technical canyon near the Smurf Village. Higher rappels than Guadalmina. Ideal for all levels.",
    videoYoutube: "",
    days: "All year",
    mainImage: {
      src: "/empty.webp",
      alt: "Sima del Diablo - Technical canyon near the Smurf Village",
    },
    images: [
      {
        src: "/sima-del-diablo.jpg",
        alt: "Sima del Diablo - Technical canyon near the Smurf Village",
      },
      {
        src: "/sima-del-diablo.jpg",
        alt: "Sima del Diablo - Technical canyon near the Smurf Village",
      },
      {
        src: "/sima-del-diablo.jpg",
        alt: "Sima del Diablo - Technical canyon near the Smurf Village",
      },
      {
        src: "/sima-del-diablo.jpg",
        alt: "Sima del Diablo - Technical canyon near the Smurf Village",
      },
    ],
    isOffer: false,
    rating: { value: 4.7, reviews: 20 },
    level: "easy",
    province: "Málaga",
    category: "Canyoning",
    categoryPath: "canyoning",
    duration: 4,
    minimumAge: 8,
    ubication: "Júzcar",
    isDisponible: false,
  },

  buitreras: {
    subtitle: "Buitreras Canyon in Malaga: an astonishing environment",
    description:
      "The Cathedral of Andalusian Canyons. Walls over 100 meters high. An unprecedented visual experience.",
    videoYoutube: "",
    days: "15/6 to 30/11",
    mainImage: {
      src: "/buitreras-1.webp",
      alt: "Buitreras canyon - The Cathedral of Andalusian Canyons",
    },
    images: [
      {
        src: "/buitreras-2.webp",
        alt: "Buitreras canyon - Narrow passage in buitreras canyon",
      },
      {
        src: "/buitreras-3.webp",
        alt: "Buitreras canyon - Rappelling down a waterfall in buitreras canyon",
      },
      {
        src: "/buitreras-4.webp",
        alt: "Buitreras canyon - Jumping into a natural pool in buitreras canyon",
      },
      {
        src: "/buitreras-5.webp",
        alt: "Buitreras canyon - Sliding down a natural water slide in buitreras canyon",
      },
      {
        src: "/buitreras-6.webp",
        alt: "Buitreras canyon - Spectacular walls in buitreras canyon",
      },
      {
        src: "/buitreras-7.webp",
        alt: "Buitreras canyon - Beautiful landscapes in buitreras canyon",
      },
      {
        src: "/buitreras-8.webp",
        alt: "Buitreras canyon - Adventurers in buitreras canyon",
      },
      {
        src: "/buitreras-9.webp",
        alt: "Buitreras canyon - Crystal clear waters in buitreras canyon",
      },
      {
        src: "/buitreras-10.webp",
        alt: "Buitreras canyon - Nature in buitreras canyon",
      },
      {
        src: "/buitreras-11.webp",
        alt: "Buitreras canyon - Canyon walls in buitreras canyon",
      },
      {
        src: "/buitreras-12.webp",
        alt: "Buitreras canyon - Canyon walls in buitreras canyon",
      },
      {
        src: "/buitreras-13.webp",
        alt: "Buitreras canyon - Canyon walls in buitreras canyon",
      },
      {
        src: "/buitreras-14.webp",
        alt: "Buitreras canyon - Canyon walls in buitreras canyon",
      },
      {
        src: "/buitreras-15.webp",
        alt: "Buitreras canyon - Canyon walls in buitreras canyon",
      },
    ],
    isOffer: false,
    rating: { value: 4.8, reviews: 5 },
    level: "moderate",
    province: "Cádiz",
    category: "Canyoning",
    categoryPath: "canyoning",
    specialPrice: "Private Experience! Price depends on group size.",
    duration: 6,
    ubication: "Colm. de la Fra., Málaga",
    minimumAge: 13,
    isDisponible: true,
  },

  // Slug actualizado según Sheet: "tajo-ronda" en vez de "tajo-de-ronda"
  "tajo-ronda": {
    subtitle:
      "Canyoning in Tajo de Ronda: Epic Urban Adventure under Puente Nuevo",
    description:
      "Cross through the ancient city of Ronda. Privileged views of the New Bridge and historical monuments.",
    videoYoutube: "https://www.youtube.com/watch?v=5OE4k_Urv3o",
    days: "Mar to Jun & Sep to Nov",
    mainImage: {
      src: "/tajo-ronda-1.webp",
      alt: "Tajo de Ronda - Cross through the ancient city of Ronda",
    },
    images: [
      {
        src: "/tajo-ronda-2.webp",
        alt: "Tajo de Ronda - Spectacular views of the New Bridge in Ronda canyon",
      },
      {
        src: "/tajo-ronda-3.webp",
        alt: "Tajo de Ronda - Rappelling down a waterfall in Ronda canyon",
      },
      {
        src: "/tajo-ronda-4.webp",
        alt: "Tajo de Ronda - Jumping into a natural pool in Ronda canyon",
      },
      {
        src: "/tajo-ronda-5.webp",
        alt: "Tajo de Ronda - Sliding down a natural water slide in Ronda canyon",
      },
      {
        src: "/tajo-ronda-6.webp",
        alt: "Tajo de Ronda - Beautiful landscapes in Ronda canyon",
      },
      {
        src: "/tajo-ronda-7.webp",
        alt: "Tajo de Ronda - Adventurers in Ronda canyon",
      },
      {
        src: "/tajo-ronda-8.webp",
        alt: "Tajo de Ronda - Crystal clear waters in Ronda canyon",
      },
      {
        src: "/tajo-ronda-9.webp",
        alt: "Tajo de Ronda - Nature in Ronda canyon",
      },
      {
        src: "/tajo-ronda-10.webp",
        alt: "Tajo de Ronda - Canyon walls in Ronda canyon",
      },
      {
        src: "/tajo-ronda-11.webp",
        alt: "Tajo de Ronda - Canyon walls in Ronda canyon",
      },
      {
        src: "/tajo-ronda-12.webp",
        alt: "Tajo de Ronda - Canyon walls in Ronda canyon",
      },
    ],
    isOffer: false,
    rating: { value: 4.6, reviews: 20 },
    level: "moderate",
    province: "Málaga",
    category: "Canyoning",
    categoryPath: "canyoning",
    specialPrice:
      "Private Experience! Available March to June and September to November.",
    duration: 4,
    minimumAge: 14,
    ubication: "Ronda, Málaga",
    isDisponible: true,
  },

  trevelez: {
    subtitle:
      "Trevelez Canyon in Granada: An intense canyon in the foothills of Sierra Nevada",
    description:
      "The highest level technical canyon in Andalusia. 14 rappels in Sierra Nevada. Only August and September.",
    videoYoutube: "",
    days: "September",
    mainImage: {
      src: "/empty.webp",
      alt: "Trevelez canyon - The highest level technical canyon in Andalusia",
    },
    images: [
      {
        src: "/empty.jpg",
        alt: "Trevelez canyon - Narrow passage in trevelez canyon",
      },
    ],
    isOffer: false,
    rating: { value: 4.4, reviews: 5 },
    level: "advanced",
    province: "Granada",
    category: "Canyoning",
    categoryPath: "canyoning",
    duration: 8,
    minimumAge: 18,
    ubication: "Órgiva",
    isDisponible: false,
  },

  calzadillas: {
    subtitle:
      "Calzadillas Canyon in Seville: The Best Place to Learn Canyoning",
    description:
      "Granite canyon in Sierra Norte. Three spectacular rappels. Perfect for autumn, winter and spring.",
    videoYoutube: "",
    days: "Winter",
    mainImage: {
      src: "/empty.webp",
      alt: "Calzadillas canyon - Granite canyon in Sierra Norte",
    },
    images: [
      {
        src: "/empty.jpg",
        alt: "Calzadillas canyon - Rappelling down a waterfall in calzadillas canyon",
      },
    ],
    isOffer: false,
    rating: { value: 0, reviews: 0 },
    level: "moderate",
    province: "Sevilla",
    category: "Canyoning",
    categoryPath: "canyoning",
    duration: 4.5,
    minimumAge: 11,
    ubication: "Almadén Plate",
    isDisponible: false,
  },

  // ==================== VIA FERRATA ====================
  ronda: {
    subtitle:
      "Via Ferrata Ronda: Climb the Iconic Tajo Cliffs near Marbella & Málaga",
    description:
      "Family-friendly via ferrata at Tajo de Ronda. Spectacular views of the New Bridge. Ideal for beginners from 7 years old.",
    videoYoutube: "https://www.youtube.com/watch?v=ofV6ZisZZ00",
    days: "All year",
    mainImage: {
      src: "/VF-Ronda-1.webp",
      alt: "Via Ferrata Ronda - Family-friendly via ferrata at Tajo de Ronda",
    },
    images: [
      {
        src: "/VF-Ronda-2.webp",
        alt: "Via Ferrata Ronda - Spectacular views of the New Bridge in via ferrata ronda",
      },
      {
        src: "/VF-Ronda-3.webp",
        alt: "Via Ferrata Ronda - Crossing a monkey bridge in via ferrata ronda",
      },
      {
        src: "/VF-Ronda-4.webp",
        alt: "Via Ferrata Ronda - Rappelling down a waterfall in via ferrata ronda",
      },
      {
        src: "/VF-Ronda-5.webp",
        alt: "Via Ferrata Ronda - Adventurers in via ferrata ronda",
      },
      {
        src: "/VF-Ronda-6.webp",
        alt: "Via Ferrata Ronda - Nature in via ferrata ronda",
      },
      {
        src: "/VF-Ronda-7.webp",
        alt: "Via Ferrata Ronda - Canyon walls in via ferrata ronda",
      },
      {
        src: "/VF-Ronda-8.webp",
        alt: "Via Ferrata Ronda - Spectacular landscapes in via ferrata ronda",
      },
      {
        src: "/VF-Ronda-9.webp",
        alt: "Via Ferrata Ronda - Aerial views in via ferrata ronda",
      },
      {
        src: "/VF-Ronda-10.webp",
        alt: "Via Ferrata Ronda - Vertical sections in via ferrata ronda",
      },
      {
        src: "/VF-Ronda-11.webp",
        alt: "Via Ferrata Ronda - Climbing the iconic Tajo cliffs in via ferrata ronda",
      },
      {
        src: "/VF-Ronda-12.webp",
        alt: "Via Ferrata Ronda - Climbing the iconic Tajo cliffs in via ferrata ronda",
      },
    ],
    isOffer: false,
    rating: { value: 0, reviews: 0 },
    level: "easy",
    province: "Málaga",
    category: "Via Ferrata",
    categoryPath: "via-ferrata",
    specialPrice: "Private Experience! Price depends on group size.",
    duration: 2.5,
    minimumAge: 7,
    ubication: "Ronda, Málaga",
    isDisponible: true,
  },

  casares: {
    subtitle:
      "Via Ferrata in Casares with Stunning Views of Africa and Gibraltar",
    description:
      "Moderate level with views of Africa and Gibraltar. Two monkey bridges and aerial traverses. 35 min from Marbella.",
    videoYoutube: "https://www.youtube.com/watch?v=ofV6ZisZZ00",
    specialPrice: "Minimum 2 people. Available on Fri & Sat.",
    days: "Fri | Sat",
    mainImage: {
      src: "/casares-1.webp",
      alt: "Via Ferrata Casares - Moderate level with views of Africa",
    },
    images: [
      {
        src: "/casares-2.webp",
        alt: "Via Ferrata Casares - Spectacular views in via ferrata casares",
      },
      {
        src: "/casares-3.webp",
        alt: "Via Ferrata Casares - Crossing a monkey bridge in via ferrata casares",
      },
      {
        src: "/casares-4.webp",
        alt: "Via Ferrata Casares - Rappelling down a waterfall in via ferrata casares",
      },
      {
        src: "/casares-5.webp",
        alt: "Via Ferrata Casares - Adventurers in via ferrata casares",
      },
      {
        src: "/casares-6.webp",
        alt: "Via Ferrata Casares - Nature in via ferrata casares",
      },
      {
        src: "/casares-7.webp",
        alt: "Via Ferrata Casares - Canyon walls in via ferrata casares",
      },
    ],
    isOffer: false,
    rating: { value: 5, reviews: 2473 },
    level: "moderate",
    province: "Málaga",
    category: "Via Ferrata",
    categoryPath: "via-ferrata",
    duration: 2.5,
    minimumAge: 11,
    ubication: "Casares, Málaga",
    isDisponible: true,
  },

  "el-chorro": {
    subtitle:
      "Via Ferrata El Chorro: An Exciting Route Next to Caminito del Rey",
    description:
      "The best via ferrata in Andalusia. Next to Caminito del Rey. 35-meter zipline and +180m elevation gain.",
    videoYoutube: "https://www.youtube.com/watch?v=ofV6ZisZZ00",
    days: "All year",
    mainImage: {
      src: "/el-chorro-1.webp",
      alt: "Via Ferrata El Chorro - The best via ferrata in Andalusia",
    },
    images: [
      {
        src: "/el-chorro-2.webp",
        alt: "Via Ferrata El Chorro - Spectacular views in el chorro via ferrata",
      },
      {
        src: "/el-chorro-3.webp",
        alt: "Via Ferrata El Chorro - Rappelling down a waterfall in el chorro via ferrata",
      },
      {
        src: "/el-chorro-4.webp",
        alt: "Via Ferrata El Chorro - Crossing a monkey bridge in el chorro via ferrata",
      },
      {
        src: "/el-chorro-5.webp",
        alt: "Via Ferrata El Chorro - Ziplining in el chorro via ferrata",
      },
      {
        src: "/el-chorro-6.webp",
        alt: "Via Ferrata El Chorro - Adventurers in el chorro via ferrata",
      },
      {
        src: "/el-chorro-7.webp",
        alt: "Via Ferrata El Chorro - Nature in el chorro via ferrata",
      },
      {
        src: "/el-chorro-8.webp",
        alt: "Via Ferrata El Chorro - Canyon walls in el chorro via ferrata",
      },
      {
        src: "/el-chorro-9.webp",
        alt: "Via Ferrata El Chorro - Spectacular landscapes in el chorro via ferrata",
      },
      {
        src: "/el-chorro-10.webp",
        alt: "Via Ferrata El Chorro - Aerial views in el chorro via ferrata",
      },
      {
        src: "/el-chorro-11.webp",
        alt: "Via Ferrata El Chorro - Challenging sections in el chorro via ferrata",
      },
    ],
    isOffer: false,
    rating: { value: 0, reviews: 0 },
    level: "advanced",
    province: "Málaga",
    category: "Via Ferrata",
    categoryPath: "via-ferrata",
    duration: 4,
    specialPrice: "Minimum 4 people. Available on Mon, Wed & Fri.",
    minimumAge: 14,
    ubication: "El Chorro, Málaga",
    isDisponible: true,
  },

  // ==================== HIKING ====================
  "la-concha": {
    subtitle: "La Concha Marbella Hike: Ascent to Marbella's most iconic peak",
    description:
      "Ascent to Marbella's most iconic peak (1,215m). Panoramic views of Costa del Sol, Gibraltar and Africa.",
    days: "All year!",
    mainImage: {
      src: "/la-concha-1.webp",
      alt: "Hiking La Concha - Ascent to Marbella's most iconic peak",
    },
    images: [
      {
        src: "/la-concha-2.webp",
        alt: "Hiking La Concha - Panoramic views from la concha peak",
      },
      {
        src: "/la-concha-3.webp",
        alt: "Hiking La Concha - Trail leading to la concha peak",
      },
      {
        src: "/la-concha-4.webp",
        alt: "Hiking La Concha - Hikers enjoying the ascent to la concha peak",
      },
      {
        src: "/la-concha-5.webp",
        alt: "Hiking La Concha - Scenic landscapes on the way to la concha peak",
      },
      {
        src: "/la-concha-6.webp",
        alt: "Hiking La Concha - Summit of la concha peak with stunning views",
      },
      {
        src: "/la-concha-7.webp",
        alt: "Hiking La Concha - Natural beauty surrounding la concha peak",
      },
      {
        src: "/la-concha-8.webp",
        alt: "Hiking La Concha - Adventurers at la concha peak",
      },
      {
        src: "/la-concha-9.webp",
        alt: "Hiking La Concha - Flora and fauna near la concha peak",
      },
      {
        src: "/la-concha-10.webp",
        alt: "Hiking La Concha - Breathtaking views from la concha peak",
      },
      {
        src: "/la-concha-11.webp",
        alt: "Hiking La Concha - Hiking trail to la concha peak",
      },
      {
        src: "/la-concha-12.webp",
        alt: "Hiking La Concha - Nature surrounding la concha peak",
      },
      {
        src: "/la-concha-13.webp",
        alt: "Hiking La Concha - Hikers enjoying the journey to la concha peak",
      },
      {
        src: "/la-concha-14.webp",
        alt: "Hiking La Concha - Majestic views from la concha peak",
      },
      {
        src: "/la-concha-15.webp",
        alt: "Hiking La Concha - Adventure awaits at la concha peak",
      },
      {
        src: "/la-concha-16.webp",
        alt: "Hiking La Concha - Exploring the trails to la concha peak",
      },
      {
        src: "/la-concha-17.webp",
        alt: "Hiking La Concha - Serene landscapes near la concha peak",
      },
    ],
    videoYoutube: "https://www.youtube.com/watch?v=lFEBPOm6354",
    isOffer: false,
    rating: { value: 0, reviews: 0 },
    level: "moderate",
    specialPrice: "Minimum 2 people. Available Mon to Sat.",
    province: "Málaga",
    category: "Hiking",
    categoryPath: "hiking",
    duration: 6.5,
    minimumAge: 11,
    ubication: "Marbella, Málaga",
    isDisponible: true,
  },

  "tajo-negro": {
    subtitle:
      "Tajo Negro Hiking Tour in Marbella: The Smart Alternative to La Concha Peak",
    description:
      "Guided 3-hour loop to Tajo Negro peak (1,085m) in Sierra Blanca. 360º views of Marbella, Gibraltar and Africa without the long climb to La Concha.",
    videoYoutube: "",
    days: "All year!",
    mainImage: tajoNegroMainImage,
    images: tajoNegroImages,
    isOffer: false,
    rating: { value: 0, reviews: 0 },
    level: "moderate",
    specialPrice: "Minimum 2 people. Available on Friday",
    province: "Málaga",
    category: "Hiking",
    categoryPath: "hiking",
    duration: 3,
    minimumAge: 8,
    ubication: "Refugio de Juanar, Ojén",
    isDisponible: true,
  },

  // Slug actualizado según Sheet: "istan" en vez de "hiking-istan"
  istan: {
    subtitle: "Hiking Istán - Ancient Moorish Irrigation Channels",
    description:
      "Route through ancient Moorish irrigation channels to the white village of Istán. Cork oak forests and Andalusian culture.",
    videoYoutube: "",
    days: "All year!",
    mainImage: {
      src: "/empty.webp",
      alt: "Hiking Istán - Route through ancient Moorish irrigation channels",
    },
    images: [],
    isOffer: false,
    rating: { value: 0, reviews: 0 },
    level: "easy",
    province: "Málaga",
    category: "Hiking",
    categoryPath: "hiking",
    duration: 3,
    minimumAge: 8,
    ubication: "Istán",
    isDisponible: false,
  },

  // Slug actualizado según Sheet: "juanar-forest" en vez de "hiking-juanar"
  "juanar-forest": {
    subtitle: "Hiking Juanar Forest - Family Adventure in Nature",
    description:
      "Family hiking through Juanar forests. Pines, eucalyptus and centuries-old olive trees. Perfect for children.",
    videoYoutube: "",
    days: "All year!",
    mainImage: {
      src: "/empty.webp",
      alt: "Hiking Juanar Forest - Family hiking through Juanar forests",
    },
    images: [],
    isOffer: false,
    rating: { value: 0, reviews: 0 },
    level: "easy",
    province: "Málaga",
    category: "Hiking",
    categoryPath: "hiking",
    duration: 2,
    minimumAge: 6,
    ubication: "Ojén",
    isDisponible: false,
  },

  // ==================== MORE ACTIVITIES ====================
  "kayak-puerto-banus": {
    subtitle: "Guided Kayak Sunrise Tour in Puerto Banús, Marbella",
    description:
      "Sunrise kayak tour from Puerto Banús. Enjoy Marbella's coast with calm waters and beautiful views.",
    videoYoutube: "",
    days: "Tue | Thu | Sat",
    specialPrice:
      "Open Group Price: Every Tue, Thu & Sat from May to October. Children under 6 y.o. FREE!",
    mainImage: {
      src: "/banus-kayak-1.webp",
      alt: "Kayak Puerto Banús - Sunrise kayak tour from Puerto Banús",
    },
    images: [
      {
        src: "/kayak-banus-2.webp",
        alt: "Kayak Puerto Banús - Kayaking along Marbella's coast",
      },
      {
        src: "/kayak-banus-3.webp",
        alt: "Kayak Puerto Banús - Enjoying the sunrise during the kayak tour",
      },
      {
        src: "/kayak-banus-4.webp",
        alt: "Kayak Puerto Banús - Kayaking in calm waters near Puerto Banús",
      },
      {
        src: "/kayak-banus-5.webp",
        alt: "Kayak Puerto Banús - Spectacular views of Marbella's coast during the kayak tour",
      },
      {
        src: "/kayak-banus-6.webp",
        alt: "Kayak Puerto Banús - Kayaking experience in Puerto Banús",
      },
      {
        src: "/kayak-banus-7.webp",
        alt: "Kayak Puerto Banús - Kayaking in the Mediterranean near Puerto Banús",
      },
      {
        src: "/kayak-banus-8.webp",
        alt: "Kayak Puerto Banús - Kayaking tour with beautiful views of Marbella's coast",
      },
    ],
    isOffer: false,
    rating: { value: 0, reviews: 0 },
    level: "easy",
    province: "Málaga",
    category: "More Activities",
    subcategory: "Kayak",
    categoryPath: "activities",
    duration: 2,
    ubication: "Marbella, Málaga",
    minimumAge: 3,
    isDisponible: true,
  },

  "kayak-guadiaro": {
    subtitle: "Kayak Guadiaro River - Where River Meets the Sea",
    description:
      "Kayaking at the mouth of the Guadiaro River. Where the river meets the Mediterranean. Spectacular landscapes.",
    videoYoutube: "",
    days: "All year!",
    mainImage: {
      src: "/empty.webp",
      alt: "Kayak Guadiaro River - Kayaking at the mouth of the Guadiaro River",
    },
    images: [],
    isOffer: false,
    rating: { value: 0, reviews: 0 },
    level: "easy",
    province: "Cádiz",
    category: "More Activities",
    categoryPath: "activities",
    subcategory: "Kayak",
    duration: 2,
    minimumAge: 6,
    ubication: "Guadiaro",
    isDisponible: false,
  },

  // Row 11 of the "info-canyoning" Sheet.
  "e-bike-marbella": {
    subtitle:
      "E-Bike Adventure from Marbella to Istán: White Villages & Sierra Blanca Tour",
    description:
      "Ride high-end e-bikes from Marbella through Sierra Blanca to Istán, the white village of water. Coastal views and a tapa stop.",
    videoYoutube: "",
    days: "All year!",
    specialPrice: "Special Open Group Price. Limited capacity.",
    mainImage: eBikeMarbellaMainImage,
    images: eBikeMarbellaImages,
    isOffer: false,
    rating: { value: 0, reviews: 0 },
    level: "moderate",
    province: "Málaga",
    category: "More Activities",
    subcategory: "E-Bike",
    categoryPath: "activities",
    duration: 4,
    minimumAge: 14,
    ubication: "Marbella / Istán",
    isDisponible: true,
  },

  "jet-ski-marbella": {
    subtitle: "Jet Ski Marbella - High-Speed Coastal Adventure",
    description:
      "Guided jet ski tours from the Marina. Search for dolphins and explore Marbella's coast with adrenaline.",
    videoYoutube: "",
    days: "All year!",
    mainImage: {
      src: "/empty.webp",
      alt: "Jet Ski Marbella - Guided jet ski tours from the Marina",
    },
    images: [],
    isOffer: false,
    rating: { value: 0, reviews: 0 },
    level: "moderate",
    province: "Málaga",
    category: "More Activities",
    subcategory: "Jet Ski",
    categoryPath: "activities",
    duration: 2,
    minimumAge: 16,
    ubication: "Marbella, Málaga",
    isDisponible: false,
  },

  "gymkhana-marbella": {
    subtitle: "Gymkhana Marbella - Interactive Scavenger Hunt Adventure",
    description:
      "Fun scavenger hunt through Marbella's old town. 12 challenges, tapas included. Perfect for groups and families.",
    videoYoutube: "",
    days: "All year!",
    mainImage: {
      src: "/empty.webp",
      alt: "Gymkhana Marbella - Fun scavenger hunt through Marbella's old town",
    },
    images: [],
    isOffer: false,
    rating: { value: 0, reviews: 0 },
    level: "easy",
    province: "Málaga",
    category: "More Activities",
    categoryPath: "activities",
    subcategory: "Gymkhana",
    duration: 3,
    minimumAge: 8,
    ubication: "Marbella, Málaga",
    isDisponible: false,
  },

  "caving-experience": {
    subtitle: "Caving Experience - Explore Málaga's Underground Wonders",
    description:
      "Family caving adventure. Discover Málaga's incredible underground world. From 7 years old.",
    videoYoutube: "",
    days: "All year!",
    mainImage: {
      src: "/empty.webp",
      alt: "Caving Experience - Family caving adventure",
    },
    images: [],
    isOffer: false,
    rating: { value: 0, reviews: 0 },
    level: "moderate",
    province: "Málaga",
    category: "More Activities",
    subcategory: "Caving",
    categoryPath: "activities",
    duration: 4,
    minimumAge: 7,
    ubication: "Málaga",
    isDisponible: false,
  },
  "caving-igualeja": {
    subtitle: "Caving Experience - Explore Málaga's Underground Wonders",
    description:
      "Family caving adventure. Discover Málaga's incredible underground world. From 7 years old.",
    videoYoutube: "",
    days: "All year!",
    mainImage: {
      src: "/empty.webp",
      alt: "Caving Igualeja - Family caving adventure",
    },
    images: [],
    isOffer: false,
    rating: { value: 0, reviews: 0 },
    level: "moderate",
    province: "Málaga",
    category: "More Activities",
    subcategory: "Caving",
    categoryPath: "activities",
    duration: 4,
    minimumAge: 7,
    ubication: "Igualeja",
    isDisponible: false,
  },
};

// Datos por defecto para excursiones que no tengan datos complementarios
export const defaultComplementaryData: ComplementaryData = {
  subtitle: "",
  description: "",
  videoYoutube: "",
  days: "All year!",
  mainImage: { src: "/empty.webp", alt: "Excursion image" },
  images: [],
  isOffer: false,
  rating: { value: 0, reviews: 0 },
  level: "moderate",
  ubication: "",
  duration: 3,
  minimumAge: 8,
  province: "Málaga",
  category: "More Activities",
  categoryPath: "activities",
  isDisponible: false,
};
