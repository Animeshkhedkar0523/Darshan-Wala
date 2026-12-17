import type { HeroSlideData, ReviewData, GalleryItemData, FaqData, BlogPostData } from "@/types/yatra";
import type { TickerEntry } from "@/components/layout/DepartureTicker";

export const HERO_SLIDES_BY_PAGE: Record<string, HeroSlideData[]> = {
  home: [
    {
      id: "home-1",
      pageKey: "home",
      headline: "The Yatra You Can Trust With Your Parents",
      accentWord: "Trust",
      subline:
        "Senior-paced temple journeys ex-Pune with caring tour managers, pure-veg Maharashtrian meals, and verified stays.",
      ctaLabel: "Explore Yatras",
      ctaHref: "/yatras",
      secondaryCtaLabel: "Build My Yatra",
      secondaryCtaHref: "/build-my-yatra",
      imageUrl: "/images/hero/slide-1-kedarnath.webp",
      imageAlt: "Kedarnath Temple nestled amid snow-capped Himalayan peaks at golden sunrise",
    },
    {
      id: "home-2",
      pageKey: "home",
      headline: "Kashi · Ayodhya · Prayagraj: Walk in Faith",
      accentWord: "Faith",
      subline:
        "Witness the sacred Ganga Aarti in Varanasi and seek blessings at Shri Ram Janmabhoomi with effortless VIP darshan guidance.",
      ctaLabel: "View Kashi Yatra",
      ctaHref: "/yatras/kashi-ayodhya-prayagraj",
      secondaryCtaLabel: "Build My Yatra",
      secondaryCtaHref: "/build-my-yatra",
      imageUrl: "/images/hero/slide-2-varanasi.webp",
      imageAlt: "Evening Ganga Aarti at Dashashwamedh Ghat in Varanasi with brass oil lamps",
    },
    {
      id: "home-3",
      pageKey: "home",
      headline: "Pilgrimages from Pune, Done With Devotion",
      accentWord: "Devotion",
      subline:
        "Ashtavinayak, Pandharpur, Shirdi, and Maharashtra Jyotirlingas in comfortable AC coaches with home-style satvik meals.",
      ctaLabel: "Pune Short Yatras",
      ctaHref: "/yatras?region=MAHARASHTRA",
      secondaryCtaLabel: "Build My Yatra",
      secondaryCtaHref: "/build-my-yatra",
      imageUrl: "/images/hero/slide-3-ashtavinayak.webp",
      imageAlt: "Ancient stone Ashtavinayak Ganesh temple adorned with marigold garlands",
    },
    {
      id: "home-4",
      pageKey: "home",
      headline: "From Kashi to Kanyakumari, 30+ Sacred Journeys",
      accentWord: "Sacred",
      subline:
        "Curated North, South, East, and West India circuits covering 12 Jyotirlingas, Char Dham, Tirupati, and Divya Desams.",
      ctaLabel: "Browse 34 Yatras",
      ctaHref: "/yatras",
      secondaryCtaLabel: "Temple Circuits",
      secondaryCtaHref: "/temple-circuits",
      imageUrl: "/images/hero/slide-4-tirupati.webp",
      imageAlt: "Intricately carved South Indian temple gopuram glowing in golden-hour sunlight",
    },
    {
      id: "home-5",
      pageKey: "home",
      headline: "Senior-Friendly. Pure-Veg. Fully Guided.",
      accentWord: "Pure-Veg.",
      subline:
        "Wheelchair, doli, and priority darshan support thoughtfully arranged so elders travel in calm dignity and peace.",
      ctaLabel: "Our Senior Care",
      ctaHref: "/about",
      secondaryCtaLabel: "Build My Yatra",
      secondaryCtaHref: "/build-my-yatra",
      imageUrl: "/images/hero/slide-5-seniors.webp",
      imageAlt: "Smiling senior Indian couple holding marigold flowers at a sunlit temple courtyard",
    },
    {
      id: "home-6",
      pageKey: "home",
      headline: "Build Your Own Yatra in 2 Minutes",
      accentWord: "Own",
      subline:
        "Choose your temples, pace, family group size, and satvik food preference—receive an instant budget estimate and bespoke plan.",
      ctaLabel: "Start Custom Planner",
      ctaHref: "/build-my-yatra",
      secondaryCtaLabel: "Explore Group Tours",
      secondaryCtaHref: "/group-departures",
      imageUrl: "/images/hero/slide-6-kailash.webp",
      imageAlt: "Mount Kailash and sacred Lake Mansarovar at golden Himalayan sunrise",
    },
  ],
  about: [
    {
      id: "about-1",
      pageKey: "about",
      headline: "Born in Pune, Guided by Shraddha",
      accentWord: "Shraddha",
      subline:
        "Pravin and the Darshan Wala family have crafted respectful, unhurried pilgrimages for over 10,000 devotees across India.",
      ctaLabel: "Explore All Yatras",
      ctaHref: "/yatras",
      imageUrl: "/images/hero/inner-care.webp",
      imageAlt: "Tour manager warmly assisting an elderly couple on stone temple steps",
    },
    {
      id: "about-2",
      pageKey: "about",
      headline: "Home-Style Satvik & Maharashtrian Meals",
      accentWord: "Satvik",
      subline:
        "Freshly prepared pure-vegetarian and Jain meals on every tour—crafted for elders' comfort and digestive ease.",
      ctaLabel: "Plan a Family Yatra",
      ctaHref: "/build-my-yatra",
      imageUrl: "/images/yatras/satvik-thali.webp",
      imageAlt: "Pure-vegetarian satvik Maharashtrian thali served on gleaming brassware",
    },
    {
      id: "about-3",
      pageKey: "about",
      headline: "Care That Feels Like Family",
      accentWord: "Family",
      subline:
        "From Pune pickup to safe return home, every senior citizen travels with dedicated assistance and 24x7 medical readiness.",
      ctaLabel: "Speak With Pravin",
      ctaHref: "/contact",
      imageUrl: "/images/hero/slide-5-seniors.webp",
      imageAlt: "Senior Indian couple smiling with marigold garlands outside a stone temple",
    },
  ],
  yatras: [
    {
      id: "yatras-1",
      pageKey: "yatras",
      headline: "34 Curated Sacred Yatra Plans",
      accentWord: "Sacred",
      subline:
        "Filter by region, temple circuit, duration, budget, or senior-friendly pace—every itinerary crafted ex-Pune.",
      ctaLabel: "Build Custom Yatra",
      ctaHref: "/build-my-yatra",
      imageUrl: "/images/hero/inner-badrinath.webp",
      imageAlt: "Badrinath Temple facade framed by misty Himalayan valleys at sunrise",
    },
    {
      id: "yatras-2",
      pageKey: "yatras",
      headline: "12 Jyotirlinga & Coastal Temple Trails",
      accentWord: "Jyotirlinga",
      subline:
        "From Somnath by the Arabian Sea to Rameswaram's sacred corridors—travel in serene comfort.",
      ctaLabel: "View Group Departures",
      ctaHref: "/group-departures",
      imageUrl: "/images/hero/inner-somnath.webp",
      imageAlt: "Somnath Temple illuminated by warm sunset light beside the Arabian Sea",
    },
    {
      id: "yatras-3",
      pageKey: "yatras",
      headline: "Weekend Darshans Around Pune",
      accentWord: "Pune",
      subline:
        "Ashtavinayak, Pandharpur, Shirdi, and Alandi–Dehu short yatras designed for families and elders.",
      ctaLabel: "Explore Maharashtra",
      ctaHref: "/yatras?region=MAHARASHTRA",
      imageUrl: "/images/hero/inner-pandharpur.webp",
      imageAlt: "Warkari devotees carrying saffron flags and palkhi at golden dawn",
    },
  ],
  circuits: [
    {
      id: "circuits-1",
      pageKey: "circuits",
      headline: "India's Revered Temple Circuits",
      accentWord: "Circuits",
      subline:
        "Explore the 12 Jyotirlingas, Char Dham, Ashtavinayak, Shakti Peeths, and Divya Desams with deep spiritual context.",
      ctaLabel: "Build My Yatra",
      ctaHref: "/build-my-yatra",
      imageUrl: "/images/hero/inner-rameswaram.webp",
      imageAlt: "Sunlit carved sandstone pillared corridor of Rameswaram Ramanathaswamy Temple",
    },
    {
      id: "circuits-2",
      pageKey: "circuits",
      headline: "Walk the Eternal Sanatan Trails",
      accentWord: "Eternal",
      subline:
        "Each sacred circuit is mapped with ideal seasons, temple timings, and senior-friendly travel pacing.",
      ctaLabel: "Browse 34 Yatras",
      ctaHref: "/yatras",
      imageUrl: "/images/hero/slide-4-tirupati.webp",
      imageAlt: "South Indian temple gopuram in warm golden-hour sunlight",
    },
    {
      id: "circuits-3",
      pageKey: "circuits",
      headline: "Maharashtra's Own Punya Bhumi",
      accentWord: "Punya",
      subline:
        "From Ashtavinayak and Sade Teen Shakti Peeth to Pandharpur Wari and Datta Kshetras.",
      ctaLabel: "Maharashtra Yatras",
      ctaHref: "/yatras?region=MAHARASHTRA",
      imageUrl: "/images/hero/slide-3-ashtavinayak.webp",
      imageAlt: "Traditional Maharashtra basalt stone Ganesh temple courtyard",
    },
  ],
  departures: [
    {
      id: "dep-1",
      pageKey: "departures",
      headline: "Fixed Group Departures Ex-Pune",
      accentWord: "Group",
      subline:
        "Join warm, like-minded devotee families with a dedicated tour manager, fixed dates, and transparent seat availability.",
      ctaLabel: "Book a Seat",
      ctaHref: "/yatras",
      imageUrl: "/images/hero/inner-pandharpur.webp",
      imageAlt: "Devotees walking together with saffron flags and palkhi at dawn",
    },
    {
      id: "dep-2",
      pageKey: "departures",
      headline: "Shravan, Kartik & Char Dham Batches",
      accentWord: "Batches",
      subline:
        "Small-to-medium batches ensuring personal care, comfortable AC travel, and unhurried darshan.",
      ctaLabel: "Custom Family Tour",
      ctaHref: "/build-my-yatra",
      imageUrl: "/images/hero/slide-1-kedarnath.webp",
      imageAlt: "Kedarnath Temple amid sunlit Himalayan snow peaks",
    },
    {
      id: "dep-3",
      pageKey: "departures",
      headline: "Reserved Seats With Small Advance",
      accentWord: "Reserved",
      subline:
        "Lock your family's twin or triple room today with an easy refundable advance and balance closer to departure.",
      ctaLabel: "Talk to Pravin",
      ctaHref: "/contact",
      imageUrl: "/images/hero/slide-2-varanasi.webp",
      imageAlt: "Evening Ganga Aarti lamps glowing over Varanasi ghats",
    },
  ],
  gallery: [
    {
      id: "gal-1",
      pageKey: "gallery",
      headline: "Moments of Quiet Grace & Devotion",
      accentWord: "Grace",
      subline:
        "Real frames from our Pune devotee batches across Kedarnath, Kashi, Rameswaram, Somnath, and Pandharpur.",
      ctaLabel: "Join Next Departure",
      ctaHref: "/group-departures",
      imageUrl: "/images/hero/slide-2-varanasi.webp",
      imageAlt: "Ganga Aarti glow at Dashashwamedh Ghat in Varanasi",
    },
    {
      id: "gal-2",
      pageKey: "gallery",
      headline: "Smiles That Define Every Yatra",
      accentWord: "Smiles",
      subline:
        "Parents, grandparents, and children sharing sacred sunrise darshans and evening bhajans together.",
      ctaLabel: "Read Pilgrim Stories",
      ctaHref: "/reviews",
      imageUrl: "/images/hero/slide-5-seniors.webp",
      imageAlt: "Smiling senior Indian couple holding marigold garlands",
    },
    {
      id: "gal-3",
      pageKey: "gallery",
      headline: "Golden Hours Across Sacred India",
      accentWord: "Sacred",
      subline:
        "From Himalayan snowline shrines to ocean-facing Jyotirlingas in Gujarat and Tamil Nadu.",
      ctaLabel: "Explore 34 Yatras",
      ctaHref: "/yatras",
      imageUrl: "/images/hero/inner-somnath.webp",
      imageAlt: "Somnath Temple at golden sunset by the Arabian Sea",
    },
  ],
  reviews: [
    {
      id: "rev-1",
      pageKey: "reviews",
      headline: "Blessings From 10,000+ Pilgrims",
      accentWord: "Blessings",
      subline:
        "Read verified stories from Pune families, senior-citizen groups, and NRIs who entrusted their parents' yatras to us.",
      ctaLabel: "Plan Parents' Yatra",
      ctaHref: "/build-my-yatra",
      imageUrl: "/images/hero/inner-care.webp",
      imageAlt: "Tour manager guiding elderly parents gently up temple steps",
    },
    {
      id: "rev-2",
      pageKey: "reviews",
      headline: "4.8★ Rated Care & Satvik Hospitality",
      accentWord: "4.8★",
      subline:
        "Consistent praise for clean hotels, Maharashtrian pure-veg food, and unhurried darshan assistance.",
      ctaLabel: "Browse Yatras",
      ctaHref: "/yatras",
      imageUrl: "/images/yatras/satvik-thali.webp",
      imageAlt: "Traditional brass pure-veg Maharashtrian thali",
    },
    {
      id: "rev-3",
      pageKey: "reviews",
      headline: "Trusted by NRIs Worldwide",
      accentWord: "Trusted",
      subline:
        "Daily WhatsApp photo updates and live tour manager coordination for sons and daughters abroad.",
      ctaLabel: "Enquire Now",
      ctaHref: "/contact",
      imageUrl: "/images/hero/slide-5-seniors.webp",
      imageAlt: "Happy elderly couple in cream and saffron silk attire at temple",
    },
  ],
  contact: [
    {
      id: "con-1",
      pageKey: "contact",
      headline: "Speak Directly With Pravin's Pune Team",
      accentWord: "Pravin's",
      subline:
        "Whether booking one seat for your parents or designing a 25-member family yatra, we listen with patience and clarity.",
      ctaLabel: "Build My Yatra",
      ctaHref: "/build-my-yatra",
      imageUrl: "/images/hero/slide-3-ashtavinayak.webp",
      imageAlt: "Stone temple courtyard in Pune region bathed in morning sun",
    },
    {
      id: "con-2",
      pageKey: "contact",
      headline: "24×7 Support Before & During Yatra",
      accentWord: "24×7",
      subline:
        "Reach us on +91 98906 71071, WhatsApp, or visit our Pune office for warm face-to-face planning.",
      ctaLabel: "Explore Yatras",
      ctaHref: "/yatras",
      imageUrl: "/images/hero/inner-care.webp",
      imageAlt: "Tour manager assisting senior pilgrims",
    },
    {
      id: "con-3",
      pageKey: "contact",
      headline: "Transparent Pricing. Zero Hidden Costs.",
      accentWord: "Transparent",
      subline:
        "Every quotation lists clear hotel categories, meal plans, and darshan inclusions upfront.",
      ctaLabel: "View Policies",
      ctaHref: "/cancellation-policy",
      imageUrl: "/images/hero/inner-rameswaram.webp",
      imageAlt: "Rameswaram stone temple corridor in morning light",
    },
  ],
  build: [
    {
      id: "build-1",
      pageKey: "build",
      headline: "Craft Your Family's Sacred Itinerary",
      accentWord: "Sacred",
      subline:
        "Select your temples, pace, stay comfort, satvik meals, and elder-care preferences in seven calm steps.",
      ctaLabel: "View Ready Yatras",
      ctaHref: "/yatras",
      imageUrl: "/images/hero/slide-6-kailash.webp",
      imageAlt: "Mount Kailash and Lake Mansarovar at golden sunrise",
    },
    {
      id: "build-2",
      pageKey: "build",
      headline: "Live Budget Estimate in Two Minutes",
      accentWord: "Estimate",
      subline:
        "Transparent per-person range updated live as you adjust days, hotel tier, and VIP darshan options.",
      ctaLabel: "Group Departures",
      ctaHref: "/group-departures",
      imageUrl: "/images/hero/inner-badrinath.webp",
      imageAlt: "Badrinath Temple facade with Himalayan backdrop",
    },
    {
      id: "build-3",
      pageKey: "build",
      headline: "Tailored for Parents & Senior Groups",
      accentWord: "Senior",
      subline:
        "Include wheelchair, doli/palki, private Tempo Traveller, and Jain or Maharashtrian food seamlessly.",
      ctaLabel: "Contact Pune Office",
      ctaHref: "/contact",
      imageUrl: "/images/hero/slide-5-seniors.webp",
      imageAlt: "Senior couple on pilgrimage holding marigold garlands",
    },
  ],
};

export const DEFAULT_TICKER_ITEMS: TickerEntry[] = [
  {
    id: "t-1",
    text: "Ashtavinayak Darshan: 10 Jan ex-Pune · from ₹4,999",
    href: "/yatras/ashtavinayak-darshan-ex-pune",
    badge: "Filling Fast",
  },
  {
    id: "t-2",
    text: "Kashi–Ayodhya–Prayagraj: 24 Jan ex-Pune · from ₹19,999",
    href: "/yatras/kashi-ayodhya-prayagraj",
    badge: "Senior Friendly",
  },
  {
    id: "t-3",
    text: "Char Dham Yatra (12D/11N): May 2027 Batches Open · from ₹39,999",
    href: "/yatras/char-dham-yatra",
    badge: "Early Bird",
  },
  {
    id: "t-4",
    text: "Maharashtra 5 Jyotirlinga: 08 Feb ex-Pune · from ₹18,999",
    href: "/yatras/maharashtra-5-jyotirlinga",
    badge: "Best Seller",
  },
  {
    id: "t-5",
    text: "Tirupati Balaji Darshan: 15 Feb ex-Pune · from ₹11,999",
    href: "/yatras/tirupati-balaji-darshan",
    badge: "VIP Darshan",
  },
  {
    id: "t-6",
    text: "Pandharpur Vitthal–Rukmini: Every Ekadashi ex-Pune · from ₹3,499",
    href: "/yatras/pandharpur-vitthal-rukmini-darshan",
    badge: "Popular",
  },
];

export const SEED_REVIEWS: ReviewData[] = [
  {
    id: "rev-1",
    authorName: "Shri Arvind & Sunanda Kulkarni",
    authorCity: "Kothrud, Pune",
    yatraName: "Kashi–Ayodhya–Prayagraj",
    packageSlug: "kashi-ayodhya-prayagraj",
    rating: 5,
    title: "Felt like travelling with our own son",
    comment:
      "At 72 and 68, we hesitated to travel to Kashi and Ayodhya. Pravinji's tour manager arranged battery carts at Ayodhya, boat seating for Ganga Aarti, and hot Maharashtrian varan-bhaat every evening. Truly unforgettable.",
    photoUrl: "/images/yatras/senior-couple.webp",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    dateLabel: "November 2026",
  },
  {
    id: "rev-2",
    authorName: "Dr. Meera Deshpande (NRI, San Jose)",
    authorCity: "California / Pune Parents",
    yatraName: "Char Dham Yatra",
    packageSlug: "char-dham-yatra",
    rating: 5,
    title: "Peace of mind from 13,000 km away",
    comment:
      "I booked Char Dham for my parents from the US. Every evening the tour manager sent WhatsApp photos and a brief voice note confirming their health and darshan. Worth every rupee.",
    photoUrl: "/images/yatras/kedarnath.webp",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    dateLabel: "October 2026",
  },
  {
    id: "rev-3",
    authorName: "Rameshwar & Vandana Joshi",
    authorCity: "Thane",
    yatraName: "Rameswaram–Madurai–Kanyakumari",
    packageSlug: "rameswaram-madurai-kanyakumari",
    rating: 5,
    title: "Clean hotels, zero hidden charges",
    comment:
      "Unlike big commercial tour operators, Darshan Wala never rushed us at Rameswaram's 22 teerthams or Meenakshi temple. Everything promised in the brochure was honoured down to the last cup of filter coffee.",
    photoUrl: "/images/yatras/rameswaram.webp",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    dateLabel: "September 2026",
  },
  {
    id: "rev-4",
    authorName: "Smt. Pratibha Patwardhan",
    authorCity: "Shivajinagar, Pune",
    yatraName: "Ashtavinayak Darshan ex-Pune",
    packageSlug: "ashtavinayak-darshan-ex-pune",
    rating: 5,
    title: "Seamless 2-day darshan with elders",
    comment:
      "Our 14-member senior citizen ladies group from Pune completed all 8 Ashtavinayaks without exhaustion. Breakfast puran poli and comfortable coach seating made all the difference.",
    photoUrl: "/images/yatras/ashtavinayak.webp",
    dateLabel: "December 2026",
  },
  {
    id: "rev-5",
    authorName: "Milind & Sneha Gokhale",
    authorCity: "Dadar, Mumbai",
    yatraName: "Dwarka–Somnath–Nageshwar",
    packageSlug: "dwarka-somnath-nageshwar",
    rating: 5,
    title: "Spiritual sunset at Somnath",
    comment:
      "Watching the evening sound-and-light show and aarti at Somnath with zero logistical stress was magical. Pure Jain options were prepared separately for my mother-in-law.",
    photoUrl: "/images/yatras/somnath.webp",
    dateLabel: "November 2026",
  },
  {
    id: "rev-6",
    authorName: "Prakash & Sulabha Bhosale",
    authorCity: "Aundh, Pune",
    yatraName: "Maharashtra 5 Jyotirlinga",
    packageSlug: "maharashtra-5-jyotirlinga",
    rating: 5,
    title: "Well-paced 6 days across Maharashtra",
    comment:
      "Every temple priest and darshan queue was coordinated in advance. Our Tempo Traveller driver was courteous and steady on ghat roads.",
    photoUrl: "/images/yatras/pandharpur-wari.webp",
    dateLabel: "August 2026",
  },
  {
    id: "rev-7",
    authorName: "Ananya & Vivek Sathe",
    authorCity: "London / Kothrud",
    yatraName: "Tirupati Balaji Darshan",
    packageSlug: "tirupati-balaji-darshan",
    rating: 5,
    title: "Smooth VIP Special Entry Darshan",
    comment:
      "Arranged a weekend Tirupati trip for my father's 70th birthday. Darshan Wala handled the Srivari darshan slots, laddu prasad, and clean rooms near Tirumala.",
    photoUrl: "/images/yatras/south-gopuram.webp",
    dateLabel: "October 2026",
  },
  {
    id: "rev-8",
    authorName: "Harshad & Kavita Mehta",
    authorCity: "Camp, Pune",
    yatraName: "Do Dham Kedarnath–Badrinath",
    packageSlug: "do-dham-kedarnath-badrinath",
    rating: 5,
    title: "Helicopter & doli arranged effortlessly",
    comment:
      "My parents needed helicopter shuttle support for Kedarnath while we trekked. Both plans synced smoothly with hot satvik food waiting at Guptkashi.",
    photoUrl: "/images/yatras/badrinath.webp",
    dateLabel: "June 2026",
  },
  {
    id: "rev-9",
    authorName: "Subhash & Mangala Chavan",
    authorCity: "Satara Road, Pune",
    yatraName: "Pandharpur Vitthal–Rukmini Darshan",
    packageSlug: "pandharpur-vitthal-rukmini-darshan",
    rating: 5,
    title: "Devotional bhajans on the bus",
    comment:
      "From abhangas during the drive to peaceful mukh darshan in Pandharpur, Pravinji personally checked on our group twice.",
    photoUrl: "/images/yatras/pandharpur-wari.webp",
    dateLabel: "November 2026",
  },
  {
    id: "rev-10",
    authorName: "Nitin & Pallavi Ranade",
    authorCity: "Nashik",
    yatraName: "Kailash Mansarovar Yatra",
    packageSlug: "kailash-mansarovar-yatra",
    rating: 5,
    title: "A lifetime dream fulfilled safely",
    comment:
      "Oxygen support, acclimatisation schedule, and warm Indian kitchen throughout Tibet gave our whole batch confidence at 15,000+ ft.",
    photoUrl: "/images/yatras/kailash.webp",
    dateLabel: "August 2026",
  },
  {
    id: "rev-11",
    authorName: "Vijayalaxmi Iyer",
    authorCity: "Viman Nagar, Pune",
    yatraName: "Tamil Nadu Temple Trail",
    packageSlug: "tamil-nadu-temple-trail",
    rating: 5,
    title: "Authentic South Indian & Maharashtrian comfort",
    comment:
      "Loved the architectural heritage storytelling at Thanjavur and Srirangam combined with reliable pure-veg dining.",
    photoUrl: "/images/yatras/south-gopuram.webp",
    dateLabel: "December 2026",
  },
  {
    id: "rev-12",
    authorName: "Gajanan & Usha Shinde",
    authorCity: "Pimpri-Chinchwad, Pune",
    yatraName: "Shirdi Sai Baba + Shani Shingnapur",
    packageSlug: "shirdi-sai-baba-shani-shingnapur",
    rating: 5,
    title: "Ideal short break for grandparents",
    comment:
      "Very close hotel to the Shirdi temple gate, Kakad Aarti slot assistance, and delicious lunch.",
    photoUrl: "/images/yatras/tour-manager.webp",
    dateLabel: "January 2026",
  },
];

export const SEED_GALLERY: GalleryItemData[] = [
  { id: "g-1", title: "Sunrise Darshan at Kedarnath Dham", yatraName: "Char Dham Yatra", year: 2026, imageUrl: "/images/yatras/kedarnath.webp", thumbUrl: "/images/thumbs/kedarnath.webp" },
  { id: "g-2", title: "Evening Maha Aarti at Dashashwamedh Ghat", yatraName: "Kashi–Ayodhya–Prayagraj", year: 2026, imageUrl: "/images/yatras/varanasi.webp", thumbUrl: "/images/thumbs/varanasi.webp" },
  { id: "g-3", title: "Marigold Garlands at Morgaon Ashtavinayak", yatraName: "Ashtavinayak Darshan ex-Pune", year: 2026, imageUrl: "/images/yatras/ashtavinayak.webp", thumbUrl: "/images/thumbs/ashtavinayak.webp" },
  { id: "g-4", title: "Golden Gopuram Light at Tirupati", yatraName: "Tirupati Balaji Darshan", year: 2026, imageUrl: "/images/yatras/south-gopuram.webp", thumbUrl: "/images/thumbs/south-gopuram.webp" },
  { id: "g-5", title: "Pune Senior Batch Blessing Moment", yatraName: "Maharashtra 5 Jyotirlinga", year: 2026, imageUrl: "/images/yatras/senior-couple.webp", thumbUrl: "/images/thumbs/senior-couple.webp" },
  { id: "g-6", title: "Sacred Reflection of Mount Kailash", yatraName: "Kailash Mansarovar Yatra", year: 2026, imageUrl: "/images/yatras/kailash.webp", thumbUrl: "/images/thumbs/kailash.webp" },
  { id: "g-7", title: "Badrinath Singhdwar Morning Light", yatraName: "Do Dham Kedarnath–Badrinath", year: 2026, imageUrl: "/images/yatras/badrinath.webp", thumbUrl: "/images/thumbs/badrinath.webp" },
  { id: "g-8", title: "Pillared Corridor of Ramanathaswamy", yatraName: "Rameswaram–Madurai–Kanyakumari", year: 2026, imageUrl: "/images/yatras/rameswaram.webp", thumbUrl: "/images/thumbs/rameswaram.webp" },
  { id: "g-9", title: "Twilight Waves Beside Somnath Temple", yatraName: "Dwarka–Somnath–Nageshwar", year: 2026, imageUrl: "/images/yatras/somnath.webp", thumbUrl: "/images/thumbs/somnath.webp" },
  { id: "g-10", title: "Satvik Puran Poli & Brass Thali", yatraName: "Ashtavinayak Darshan ex-Pune", year: 2026, imageUrl: "/images/yatras/satvik-thali.webp", thumbUrl: "/images/thumbs/satvik-thali.webp" },
  { id: "g-11", title: "Warkari Palkhi & Saffron Flags", yatraName: "Pandharpur Vitthal–Rukmini Darshan", year: 2026, imageUrl: "/images/yatras/pandharpur-wari.webp", thumbUrl: "/images/thumbs/pandharpur-wari.webp" },
  { id: "g-12", title: "Guiding Elders Up Temple Steps", yatraName: "Kashi–Ayodhya–Prayagraj", year: 2026, imageUrl: "/images/yatras/tour-manager.webp", thumbUrl: "/images/thumbs/tour-manager.webp" },
  { id: "g-13", title: "Floating Diyas on Mother Ganga", yatraName: "Kashi–Ayodhya–Prayagraj", year: 2025, imageUrl: "/images/yatras/ganga-aarti.webp", thumbUrl: "/images/thumbs/varanasi.webp" },
  { id: "g-14", title: "Snow Peaks Behind Kedarnath Courtyard", yatraName: "Char Dham by Helicopter", year: 2025, imageUrl: "/images/yatras/kedarnath.webp", thumbUrl: "/images/thumbs/kedarnath.webp" },
  { id: "g-15", title: "Morning Samai Lamp & Temple Bells", yatraName: "Maharashtra 5 Jyotirlinga", year: 2025, imageUrl: "/images/yatras/ashtavinayak.webp", thumbUrl: "/images/thumbs/ashtavinayak.webp" },
  { id: "g-16", title: "Meenakshi Madurai Gopuram Detail", yatraName: "Tamil Nadu Temple Trail", year: 2025, imageUrl: "/images/yatras/south-gopuram.webp", thumbUrl: "/images/thumbs/south-gopuram.webp" },
  { id: "g-17", title: "Family Group After Somnath Aarti", yatraName: "Complete 12 Jyotirlinga Yatra", year: 2025, imageUrl: "/images/yatras/somnath.webp", thumbUrl: "/images/thumbs/somnath.webp" },
  { id: "g-18", title: "Sunbeams Through Rameswaram Hall", yatraName: "Rameswaram–Madurai–Kanyakumari", year: 2025, imageUrl: "/images/yatras/rameswaram.webp", thumbUrl: "/images/thumbs/rameswaram.webp" },
  { id: "g-19", title: "Senior Devotees at Kothrud Departure", yatraName: "Pandharpur Vitthal–Rukmini Darshan", year: 2025, imageUrl: "/images/yatras/senior-couple.webp", thumbUrl: "/images/thumbs/senior-couple.webp" },
  { id: "g-20", title: "Alaknanda Valley & Badrinath Temple", yatraName: "Char Dham Yatra", year: 2025, imageUrl: "/images/yatras/badrinath.webp", thumbUrl: "/images/thumbs/badrinath.webp" },
  { id: "g-21", title: "Pure-Veg Jain & Satvik Feast", yatraName: "Dwarka–Somnath–Nageshwar", year: 2025, imageUrl: "/images/yatras/satvik-thali.webp", thumbUrl: "/images/thumbs/satvik-thali.webp" },
  { id: "g-22", title: "Lake Mansarovar Dawn Meditation", yatraName: "Kailash Mansarovar Yatra", year: 2025, imageUrl: "/images/yatras/kailash.webp", thumbUrl: "/images/thumbs/kailash.webp" },
  { id: "g-23", title: "Wari Abhanga & Taal Procession", yatraName: "Alandi–Dehu–Jejuri Day Yatra", year: 2025, imageUrl: "/images/yatras/pandharpur-wari.webp", thumbUrl: "/images/thumbs/pandharpur-wari.webp" },
  { id: "g-24", title: "Personalised Care at Every Step", yatraName: "Shirdi Sai Baba + Shani Shingnapur", year: 2025, imageUrl: "/images/yatras/tour-manager.webp", thumbUrl: "/images/thumbs/tour-manager.webp" },
];

export const SEED_FAQS: FaqData[] = [
  {
    id: "faq-1",
    category: "Senior Care",
    question: "How does Darshan Wala support senior citizens and parents travelling alone?",
    answer:
      "Every group departure has an experienced Pune-based tour manager who assists elders from boarding to temple darshan. We maintain an unhurried itinerary pace, select ground-floor or lift-equipped verified hotels, pre-arrange wheelchair / battery-cart / doli options wherever available, and send daily WhatsApp updates to family members.",
  },
  {
    id: "faq-2",
    category: "Food & Diet",
    question: "What kind of food is served on tour? Are Jain and Maharashtrian meals available?",
    answer:
      "100% pure-vegetarian satvik meals are served across every yatra. On Maharashtra and group departures, our menus highlight comforting Maharashtrian home-style dishes (varan-bhaat, chapati, bhaji, sabudana khichdi on ekadashi/upvas days). Strictly Jain (no onion, no garlic, no root vegetables) and low-spice senior meals are arranged on prior request.",
  },
  {
    id: "faq-3",
    category: "Booking & Payment",
    question: "How much advance is needed to confirm a seat, and how can NRIs pay?",
    answer:
      "Most Maharashtra yatras confirm with ₹1,500–₹2,500 per person advance, and all-India / Himalayan yatras with ₹5,000–₹10,000 per person. You can pay securely online via Razorpay (Indian & international cards, UPI, NetBanking) or bank transfer, with GST-compliant digital invoices issued instantly.",
  },
  {
    id: "faq-4",
    category: "Inclusions",
    question: "Are there any hidden charges during the yatra?",
    answer:
      "Never. Your quotation and booking page clearly list included hotels, meals, AC transport, tolls, and standard darshan assistance. Optional extras like VIP darshan passes, special Rudrabhishek pujas, helicopter tickets, or personal pony/doli are transparently priced upfront as optional add-ons.",
  },
  {
    id: "faq-5",
    category: "Custom Tours",
    question: "Can we customise dates and hotels for a private family yatra?",
    answer:
      "Yes! Use our Build My Yatra planner in 2 minutes to select your temples, dates, preferred departure city, and hotel tier (from clean dharamshalas to 4★ luxury properties). Pravin's team prepares a personalised day-by-day quotation within hours.",
  },
  {
    id: "faq-6",
    category: "Cancellations",
    question: "What is your cancellation and refund policy?",
    answer:
      "Cancellations 30+ days prior to departure receive a full refund minus minimal booking/rail/flight charges; 15–29 days prior receive 50% refund or free date credit for a future yatra; under 14 days depends on hotel and transport partner rules. Full policy details are published on our Cancellation Policy page.",
  },
  {
    id: "faq-7",
    category: "Support",
    question: "Who do we contact in case of an emergency during the yatra?",
    answer:
      "Each yatra carries a 24×7 active tour manager helpline plus Pravin's direct Pune control desk (+91 98906 71071). Our coaches also carry first-aid kits, oximeters for high-altitude trips, and standby local medical contacts.",
  },
  {
    id: "faq-8",
    category: "NRI Bookings",
    question: "Can NRIs book a yatra for parents living in Pune or Mumbai?",
    answer:
      "Yes, many of our bookings come from sons and daughters in the US, UK, Australia, UAE, and Singapore. We handle home/airport pickup in Pune or Mumbai, ID verification, international Razorpay payment, and send daily WhatsApp darshan photos directly to you.",
  },
];

export const SEED_BLOG_POSTS: BlogPostData[] = [
  {
    slug: "preparing-elderly-parents-for-char-dham-yatra",
    title: "Preparing Elderly Parents (60+) for Char Dham & Kedarnath: A Practical Pune Checklist",
    excerpt:
      "From gentle 4-week walking prep and medical fitness tips to choosing between helicopter, palki, and paced stops at Guptkashi.",
    content:
      "Taking your parents on Char Dham Yatra is among the most deeply fulfilling duties of a family. At Darshan Wala, we advise beginning gentle 20-minute evening walks four weeks before departure, carrying regular prescriptions in two separate bags, layering thermal innerwear for Kedarnath mornings, and opting for an extra acclimatisation night at Sonprayag or Guptkashi. Our tour managers monitor oxygen levels daily and pre-arrange helicopter shuttles or certified palki carriers wherever needed.",
    coverImage: "/images/yatras/kedarnath.webp",
    category: "Senior Care Guide",
    readTime: "4 min read",
    dateLabel: "November 2026",
  },
  {
    slug: "how-to-plan-ashtavinayak-from-pune-in-two-days",
    title: "Ashtavinayak Darshan ex-Pune: Best Route Order, Temple Timings & Satvik Stops",
    excerpt:
      "How to cover Morgaon, Siddhatek, Pali, Mahad, Theur, Lenyadri, Ozar, and Ranjangaon smoothly without rushing morning darshan.",
    content:
      "Starting early from Pune at 5:30 AM toward Morgaon (Mayureshwar) sets an auspicious rhythm for the Ashtavinayak parikrama. Taking Siddhatek and Theur on Day 1 morning keeps highway transfers short, followed by Ranjangaon, Ozar, and overnight comfortable rest near Lenyadri. Day 2 covers Mahad and Pali seamlessly so elders return to Pune by evening dinner time.",
    coverImage: "/images/yatras/ashtavinayak.webp",
    category: "Maharashtra Trails",
    readTime: "3 min read",
    dateLabel: "October 2026",
  },
  {
    slug: "satvik-jain-food-while-travelling-across-india",
    title: "How We Keep Pure-Veg, Jain & Home-Style Maharashtrian Meals Hygienic on Tour",
    excerpt:
      "Behind the scenes of our vetted temple kitchens, travel cooks, and upvas-friendly menus from Kashi to Rameswaram.",
    content:
      "Clean, light, sattvik food can make or break a pilgrimage for senior travellers. Every Darshan Wala partner kitchen uses RO drinking water, fresh morning preparations without excess oil or spice, and dedicated Jain vessels when requested. On Ekadashi and Sankashti Chaturthi, our guests are always greeted with warm sabudana khichdi, rajgira, and fresh fruit.",
    coverImage: "/images/yatras/satvik-thali.webp",
    category: "Satvik Dining",
    readTime: "3 min read",
    dateLabel: "September 2026",
  },
];
