export type RegionKey =
  | "MAHARASHTRA"
  | "NORTH"
  | "SOUTH"
  | "EAST"
  | "WEST"
  | "CENTRAL"
  | "INTERNATIONAL";

export interface PackageTierData {
  id?: string;
  name: "Standard" | "Deluxe" | "Premium";
  description: string;
  twinPrice: number;
  triplePrice: number;
  quadPrice: number;
  hotelClass: string;
}

export interface ItineraryDayData {
  dayNumber: number;
  title: string;
  description: string;
  meals: string;
  stay: string;
  image: string;
}

export interface DepartureData {
  id: string;
  packageSlug: string;
  packageTitle: string;
  packageCode: string;
  departureDate: string; // ISO YYYY-MM-DD
  returnDate: string;
  departureCity: string;
  totalSeats: number;
  bookedSeats: number;
  price: number;
  durationLabel: string;
  tourManager: string;
  status: "OPEN" | "FILLING_FAST" | "FULL";
}

export interface YatraPackage {
  id: string;
  code: string;
  slug: string;
  title: string;
  subtitle: string;
  region: RegionKey;
  circuitSlug: string;
  circuitName: string;
  durationDays: number;
  durationNights: number;
  durationLabel: string;
  routeLine: string;
  startCity: string;
  endCity: string;
  overview: string;
  bestSeason: string;
  difficulty: "EASY" | "MODERATE" | "CHALLENGING";
  seniorFriendly: boolean;
  helicopterOption: boolean;
  tourType: "GROUP" | "PRIVATE" | "BOTH";
  basePrice: number;
  advanceAmount: number;
  coverImage: string;
  galleryImages: { url: string; alt: string }[];
  inclusions: string[];
  exclusions: string[];
  hotelsSummary: string;
  foodDetails: string;
  thingsToCarry: string[];
  addOns: { id: string; label: string; price: number; description: string }[];
  tiers: PackageTierData[];
  itinerary: ItineraryDayData[];
  departureMonths: string[];
  templesCovered: { name: string; location: string; significance: string; image: string }[];
  isFeatured: boolean;
  isBestSeller: boolean;
  isPublished: boolean;
}

export interface CircuitData {
  slug: string;
  name: string;
  subtitle: string;
  significance: string;
  bestTime: string;
  howWeCover: string;
  coverImage: string;
  templeCountLabel: string;
  temples: {
    slug: string;
    name: string;
    deity: string;
    city: string;
    state: string;
    significance: string;
    image: string;
  }[];
}

export interface HeroSlideData {
  id: string;
  pageKey: string;
  headline: string;
  accentWord: string;
  subline: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ReviewData {
  id: string;
  authorName: string;
  authorCity: string;
  yatraName: string;
  packageSlug?: string;
  rating: number;
  title: string;
  comment: string;
  photoUrl: string;
  videoUrl?: string;
  dateLabel: string;
}

export interface GalleryItemData {
  id: string;
  title: string;
  yatraName: string;
  year: number;
  imageUrl: string;
  thumbUrl: string;
}

export interface FaqData {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface BlogPostData {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  readTime: string;
  dateLabel: string;
}
