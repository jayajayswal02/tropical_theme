export interface MemoryItem {
  id: string;
  title: string;
  caption: string;
  dateLabel: string;
  image: string;
  accent: string;
  rotation: number;
}

export interface SurpriseGiftItem {
  id: string;
  title: string;
  tag: string;
  boxGradient: string;
  ribbonGradient: string;
  message: string;
  reward: string;
}

export interface WishCardItem {
  id: string;
  author: string;
  relation: string;
  message: string;
  accent: "coral" | "turquoise" | "gold";
}

export interface TimelineMilestone {
  id: string;
  step: string;
  title: string;
  description: string;
  targetHref: string;
  timeLabel: string;
}

export const DEFAULT_BIRTHDAY_NAME = "Princess";
export const DEFAULT_BIRTHDAY_DATE = "2026-12-10T00:00:00";

export const HERO_PHOTO = {
  src: "/images/hero-tropical-keepsake.svg",
  alt: "Tropical Hibiscus Crown & Golden Birthday Sunset Keepsake",
  badge: "Aloha Birthday Star 🌺",
  title: "Our Tropical Birthday Star",
  subtitle: "Golden sunsets, hibiscus blooms & endless island magic ✨",
};

export const SURPRISE_GIFTS: SurpriseGiftItem[] = [
  {
    id: "sunset-treasure",
    title: "Sunset Treasure Box",
    tag: "Coral & Gold",
    boxGradient: "from-rose-400 via-pink-500 to-orange-400",
    ribbonGradient: "from-amber-200 via-yellow-300 to-amber-500",
    message:
      "Every sunset on the island glows a little warmer because today celebrates YOU!",
    reward: "VIP Sunset Cabana Pass & Endless Champagne Toasts 🥂",
  },
  {
    id: "aloha-wish-chest",
    title: "Aloha Wish Chest",
    tag: "Turquoise Lagoon",
    boxGradient: "from-teal-400 via-cyan-500 to-emerald-600",
    ribbonGradient: "from-amber-100 via-yellow-300 to-amber-400",
    message:
      "May your spirit stay as free and radiant as turquoise Hawaiian waves beneath golden skies.",
    reward: "A Year of Ocean Adventures & Tropical Escapes 🌊",
  },
  {
    id: "hibiscus-bloom-box",
    title: "Hibiscus Crown Gift",
    tag: "Sunset Orchid",
    boxGradient: "from-orange-400 via-rose-500 to-pink-600",
    ribbonGradient: "from-yellow-100 via-amber-300 to-orange-400",
    message:
      "You deserve crowns of fresh plumeria, laughter that echoes past midnight, and pure joy!",
    reward: "Custom Tropical Flower Lei & Golden Starlight Wish 🌺",
  },
  {
    id: "starlight-keepsake",
    title: "Starlight Keepsake",
    tag: "Champagne Night",
    boxGradient: "from-amber-400 via-orange-500 to-rose-500",
    ribbonGradient: "from-teal-200 via-cyan-300 to-emerald-400",
    message:
      "Something magical is waiting for you—every dream you dare to dream is ready to bloom!",
    reward: "Private Beach Fireworks & Midnight Lantern Release 🎆",
  },
];

export const MEMORIES: MemoryItem[] = [
  {
    id: "sunset-bonfire",
    title: "Sunset Shore Glow",
    caption: "Golden fairy lights swaying above warm Hawaiian sand as the ocean sang at dusk.",
    dateLabel: "Chapter I • Golden Hour",
    image: "/images/memories/memory-1.svg",
    accent: "from-orange-400/45 via-rose-400/30 to-amber-300/40",
    rotation: -2.2,
  },
  {
    id: "sky-lanterns",
    title: "Lanterns Over Lagoon",
    caption: "A constellation of warm golden lanterns drifting softly across turquoise waters.",
    dateLabel: "Chapter II • Wishes",
    image: "/images/memories/memory-2.svg",
    accent: "from-amber-300/45 via-teal-400/30 to-rose-400/35",
    rotation: 1.8,
  },
  {
    id: "hibiscus-blossom",
    title: "Aloha Floral Crown",
    caption: "Fresh coral hibiscus and sunlit plumeria petals celebrating the brightest soul.",
    dateLabel: "Chapter III • Aloha",
    image: "/images/memories/memory-3.svg",
    accent: "from-rose-400/45 via-orange-300/30 to-emerald-400/30",
    rotation: -1.4,
  },
  {
    id: "sunset-balloons",
    title: "Coral & Gold Dreams",
    caption: "Pearl balloons and champagne ribbons dancing beside swaying coconut palms.",
    dateLabel: "Chapter IV • Party",
    image: "/images/memories/memory-4.svg",
    accent: "from-amber-300/45 via-rose-400/35 to-cyan-400/30",
    rotation: 2.4,
  },
  {
    id: "island-boardwalk",
    title: "Oceanfront Festival",
    caption: "Warm Edison party bulbs and island music welcoming everyone to the beach stage.",
    dateLabel: "Chapter V • Rhythm",
    image: "/images/memories/memory-5.svg",
    accent: "from-teal-400/40 via-amber-300/35 to-rose-400/35",
    rotation: -1.8,
  },
  {
    id: "midnight-fireworks",
    title: "Paradise Fireworks",
    caption: "Dazzling golden sparks mirrored across calm island waves under a starry sky.",
    dateLabel: "Chapter VI • Forever",
    image: "/images/memories/memory-6.svg",
    accent: "from-amber-400/50 via-rose-500/35 to-teal-500/35",
    rotation: 1.6,
  },
];

export const VIDEO_REELS = [
  {
    id: "sunset-arrival",
    title: "Sunset Beach Arrival",
    subtitle: "Golden waves, palm silhouettes & floating hibiscus petals",
    duration: 18,
    palette: ["#fb7185", "#f97316", "#fbbf24", "#14b8a6"],
  },
  {
    id: "luau-dance-night",
    title: "Island Dance Floor Magic",
    subtitle: "Lanterns, neon lights & tropical festival energy",
    duration: 20,
    palette: ["#14b8a6", "#fbbf24", "#f43f5e", "#064e3b"],
  },
  {
    id: "fireworks-coast",
    title: "Midnight Fireworks Over Maui",
    subtitle: "Golden sky bursts reflected on calm ocean tide",
    duration: 22,
    palette: ["#fde047", "#fb7185", "#2dd4bf", "#f97316"],
  },
];

export const SPECIAL_WISHES: WishCardItem[] = [
  {
    id: "w1",
    author: "With Endless Aloha",
    relation: "Island Sunset Blessing",
    message:
      "May every wave bring you peace, every sunset remind you how loved you are, and every sunrise open a golden new adventure.",
    accent: "coral",
  },
  {
    id: "w2",
    author: "Your Celebration Crew",
    relation: "Beach Party Toast",
    message:
      "Here is to barefoot dances on warm sand, sparkling champagne laughter, and memories that shine brighter than the stars!",
    accent: "turquoise",
  },
  {
    id: "w3",
    author: "From the Heart",
    relation: "Golden Wish",
    message:
      "You bring tropical sunshine wherever you walk. Keep glowing, dreaming fearlessly, and spreading magic every single day!",
    accent: "gold",
  },
  {
    id: "w4",
    author: "Starlight Wishes",
    relation: "Midnight Lantern",
    message:
      "May this birthday year overflow with breathtaking journeys, sweet surprises, unforgettable nights, and boundless happiness.",
    accent: "coral",
  },
  {
    id: "w5",
    author: "Paradise Keepers",
    relation: "Hibiscus Blessing",
    message:
      "Just like a rare island bloom, your kindness and radiance make the world infinitely more vibrant. Happy Birthday!",
    accent: "turquoise",
  },
  {
    id: "w6",
    author: "Forever Grateful",
    relation: "Champagne Finale",
    message:
      "May all your whispered candle wishes take flight tonight and return to you multiplied in joy, love, and golden wonder.",
    accent: "gold",
  },
];

export const WHEEL_REWARDS = [
  { label: "Sunset Toast 🥂", color: "#fb7185", message: "Raise a sparkling glass! A golden beachside toast is dedicated to you!" },
  { label: "Flower Crown 🌺", color: "#f97316", message: "You won a fresh Hawaiian hibiscus & plumeria crown of honor!" },
  { label: "Extra Wish ✨", color: "#fbbf24", message: "A bonus shooting-star birthday wish has been added to your night!" },
  { label: "Dance Spotlight 🪩", color: "#14b8a6", message: "The beach stage spotlights are all yours—time to own the dance floor!" },
  { label: "Treasure Box 🎁", color: "#e11d48", message: "Double golden sparkles & a VIP surprise gift unlock!" },
  { label: "Lagoon Cruise ⛵", color: "#0d9488", message: "Dream getaway ticket: twilight catamaran cruise across turquoise waters!" },
  { label: "Cake First Slice 🍰", color: "#f59e0b", message: "First ceremonial slice of the tropical coral celebration cake!" },
  { label: "Fireworks Encore 🎆", color: "#065f46", message: "Instant fireworks & confetti encore in your honor!" },
];

export const LUCKY_ENVELOPES = [
  {
    id: "coral-env",
    title: "Hibiscus Coral Seal",
    tag: "Love & Sunshine",
    gradient: "from-rose-400 via-pink-500 to-orange-400",
    salutation: "Dearest Birthday Star,",
    wish: "May your heart stay warm as Hawaiian sunbeams and your laughter echo across every shoreline you visit this year!",
  },
  {
    id: "gold-env",
    title: "Champagne Gold Seal",
    tag: "Dreams & Magic",
    gradient: "from-amber-300 via-yellow-400 to-orange-500",
    salutation: "To Someone Truly Extraordinary,",
    wish: "Every dream waiting quietly in your heart has golden wings tonight. Shine boldly—this whole year belongs to you!",
  },
  {
    id: "turquoise-env",
    title: "Turquoise Lagoon Seal",
    tag: "Adventure & Joy",
    gradient: "from-teal-400 via-cyan-500 to-emerald-600",
    salutation: "Aloha & Happy Birthday!",
    wish: "Wishing you turquoise mornings, starlit beach dinners, fearless adventures, and endless moments of pure wonder.",
  },
];

export const CELEBRATION_TIMELINE: TimelineMilestone[] = [
  {
    id: "entrance",
    step: "01",
    title: "The Magical Entrance",
    description: "Golden fairy lights & ocean waves welcome you to paradise.",
    targetHref: "#home",
    timeLabel: "5:30 PM • Sunset",
  },
  {
    id: "gift",
    step: "02",
    title: "Opening the Gift",
    description: "Coral & gold ribbons untie to unleash birthday magic.",
    targetHref: "#gifts",
    timeLabel: "6:15 PM • Reveal",
  },
  {
    id: "candles",
    step: "03",
    title: "Lighting the Candles",
    description: "Sparkling candles glow atop the coral tropical cake.",
    targetHref: "#cake",
    timeLabel: "7:00 PM • Glow",
  },
  {
    id: "wish",
    step: "04",
    title: "Making a Wish",
    description: "Close your eyes, blow the flames & send wishes to the stars.",
    targetHref: "#cake",
    timeLabel: "7:15 PM • Wish",
  },
  {
    id: "cutting",
    step: "05",
    title: "Cake Cutting",
    description: "Ceremonial slice served beside beachside champagne & fruit.",
    targetHref: "#dinner",
    timeLabel: "7:45 PM • Feast",
  },
  {
    id: "fireworks",
    step: "06",
    title: "Grand Fireworks Celebration",
    description: "Lanterns & golden fireworks illuminate the Hawaiian night sky.",
    targetHref: "#fireworks",
    timeLabel: "9:00 PM • Finale",
  },
];

export const NAV_LINKS = [
  { label: "Paradise", href: "#home" },
  { label: "Gifts", href: "#gifts" },
  { label: "Party Stage", href: "#party" },
  { label: "Cake", href: "#cake" },
  { label: "Activities", href: "#activities" },
  { label: "Gallery", href: "#memories" },
  { label: "Dinner", href: "#dinner" },
  { label: "Wishes", href: "#wishes" },
] as const;
