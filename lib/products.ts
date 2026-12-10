export type Category = "headphones" | "earbuds" | "gaming" | "speakers";

export type Colorway = { name: string; hex: string };

export type Product = {
  slug: string;
  name: string;
  category: Category;
  tagline: string;
  price: number;
  compareAt?: number;
  badge?: "New" | "Best seller" | "Limited";
  colors: Colorway[];
  images: string[];
  lifestyle: string;
  description: string;
  highlights: string[];
  features: { title: string; body: string }[];
  specs: [string, string][];
  inBox: string[];
};

const img = (n: string) => `/img/${n}.jpg`;

export const products: Product[] = [
  {
    slug: "rumble-pro",
    name: "Rumble Pro",
    category: "headphones",
    tagline: "Bass you feel in your chest, with noise cancelling to match",
    price: 139.99,
    compareAt: 219.99,
    badge: "Best seller",
    colors: [
      { name: "Blackout", hex: "#16161a" },
      { name: "Riso Blue", hex: "#2733ff" },
      { name: "Bone", hex: "#e6e1d6" },
      { name: "Flare Pink", hex: "#ff48b0" },
    ],
    images: [img("rumble-pro-1"), img("life-subway")],
    lifestyle: img("life-street"),
    description:
      "Rumble Pro puts two haptic drivers behind the ear cushions, so low end arrives as a physical thump instead of just a louder sound. Turn the slider up for a basement show, down for a podcast. Hybrid noise cancelling blocks the bus, the plane and the neighbour's drill.",
    highlights: ["Adjustable haptic bass", "Hybrid active noise cancelling", "60-hour battery", "10 min charge = 4 hours"],
    features: [
      { title: "Bass on a slider", body: "Two haptic drivers react to the low end of whatever you play. Slide from off to earthquake on the left cup." },
      { title: "Quiet when you want it", body: "Six microphones and hybrid ANC take out engine drone and street noise. Tap once for ambient mode to hear your stop." },
      { title: "Two days of music", body: "Up to 60 hours per charge with ANC off, 45 with it on. A 10-minute USB-C top-up gets you four more." },
    ],
    specs: [
      ["Driver", "40 mm dynamic + dual haptic"],
      ["Frequency response", "20 Hz – 20 kHz"],
      ["Battery", "Up to 60 h (45 h with ANC)"],
      ["Charging", "USB-C, fast charge"],
      ["Bluetooth", "5.3, multipoint"],
      ["Weight", "285 g"],
    ],
    inBox: ["Rumble Pro headphones", "Soft travel case", "USB-C cable", "3.5 mm audio cable"],
  },
  {
    slug: "rumble-evo",
    name: "Rumble Evo",
    category: "headphones",
    tagline: "The original haptic-bass headphone, now lighter",
    price: 99.99,
    compareAt: 159.99,
    colors: [
      { name: "Blackout", hex: "#16161a" },
      { name: "Sun", hex: "#f7c600" },
      { name: "Concrete", hex: "#9a9a96" },
    ],
    images: [img("rumble-evo-1"), img("rumble-evo-2")],
    lifestyle: img("skate-city"),
    description:
      "Everything that made Rumble famous, 40 grams lighter. Fold it flat, throw it in a backpack, and get 40 hours of haptic bass on the way to wherever.",
    highlights: ["Haptic bass slider", "40-hour battery", "Folds flat", "Find-my-headphones ping"],
    features: [
      { title: "Lighter frame", body: "A reinforced nylon band drops the weight to 245 g without losing clamp." },
      { title: "Fold and go", body: "Cups rotate flat and fold in, so it fits a jacket pocket or a skate bag." },
      { title: "Find it fast", body: "Ping your headphones from your phone when they're lost under the couch." },
    ],
    specs: [
      ["Driver", "40 mm dynamic + haptic"],
      ["Battery", "Up to 40 h"],
      ["Charging", "USB-C"],
      ["Bluetooth", "5.2"],
      ["Weight", "245 g"],
    ],
    inBox: ["Rumble Evo headphones", "USB-C cable"],
  },
  {
    slug: "drift-anc",
    name: "Drift ANC",
    category: "headphones",
    tagline: "Studio-tuned noise cancelling for long flights and long days",
    price: 179.99,
    badge: "New",
    colors: [
      { name: "Graphite", hex: "#2c2c30" },
      { name: "Fog", hex: "#c9ccd1" },
    ],
    images: [img("drift-1"), img("life-mountain")],
    lifestyle: img("life-window"),
    description:
      "Drift is our calmest headphone. Memory-foam cushions, adaptive noise cancelling that re-tunes 200 times a second, and a flat studio sound you can adjust in the HOWL app.",
    highlights: ["Adaptive ANC", "Memory-foam cushions", "Custom EQ in the app", "50-hour battery"],
    features: [
      { title: "Adapts as you move", body: "Drift listens to your surroundings and adjusts cancelling for a cabin, a café or an open office." },
      { title: "Comfortable for hours", body: "Protein-leather memory foam and a 4-point headband spread the weight evenly." },
      { title: "Your sound, your way", body: "Start from a flat studio tuning and build your own EQ, or pick a preset." },
    ],
    specs: [
      ["Driver", "40 mm bio-cellulose"],
      ["Battery", "Up to 50 h"],
      ["Bluetooth", "5.3, LDAC, multipoint"],
      ["Weight", "260 g"],
    ],
    inBox: ["Drift ANC headphones", "Hard case", "USB-C cable", "Flight adapter"],
  },
  {
    slug: "tape-deck",
    name: "Tape Deck",
    category: "headphones",
    tagline: "Wired on-ears with a metal finish and zero battery",
    price: 39.99,
    colors: [
      { name: "Tan Leather", hex: "#8a5a3b" },
      { name: "Chrome", hex: "#c0c0c0" },
    ],
    images: [img("tape-1"), img("tape-2")],
    lifestyle: img("life-eyes"),
    description:
      "No pairing, no charging. Tape Deck is a lightweight wired on-ear with brushed metal cups and a braided cable that won't tangle.",
    highlights: ["Braided 1.2 m cable", "In-line mic", "Brushed metal cups", "Never needs charging"],
    features: [
      { title: "Plug and play", body: "Works with anything that has a 3.5 mm jack, from your laptop to an old iPod." },
      { title: "Built to last", body: "Braided cable and metal hinges survive the bottom of a backpack." },
    ],
    specs: [
      ["Driver", "36 mm dynamic"],
      ["Cable", "1.2 m braided, 3.5 mm"],
      ["Weight", "170 g"],
    ],
    inBox: ["Tape Deck headphones"],
  },
  {
    slug: "pulse-360-anc",
    name: "Pulse 360 ANC",
    category: "earbuds",
    tagline: "Noise-cancelling earbuds tuned for loud music",
    price: 89.99,
    compareAt: 129.99,
    badge: "Best seller",
    colors: [
      { name: "Blackout", hex: "#16161a" },
      { name: "Night Blue", hex: "#1f2a6b" },
      { name: "Flare Pink", hex: "#ff48b0" },
    ],
    images: [img("pulse-1"), img("pulse-2")],
    lifestyle: img("life-cap"),
    description:
      "Pulse 360 seals out the world with active noise cancelling and a choice of four tip sizes, then fills the gap with big, punchy bass. Spatial audio makes live recordings sound like you're in the room.",
    highlights: ["Active noise cancelling", "Spatial audio", "32 hours with case", "IPX4 sweat resistant"],
    features: [
      { title: "Seal the deal", body: "Four tip sizes and an in-app fit test so ANC works the way it should." },
      { title: "Stage sound", body: "Spatial audio widens live and concert recordings around your head." },
      { title: "Pocket battery", body: "8 hours in the buds, 24 more in the case." },
    ],
    specs: [
      ["Driver", "12 mm dynamic"],
      ["Battery", "8 h buds + 24 h case"],
      ["Water resistance", "IPX4"],
      ["Bluetooth", "5.3"],
    ],
    inBox: ["Pulse 360 earbuds", "Charging case", "4 pairs of ear tips", "USB-C cable"],
  },
  {
    slug: "pulse-sport",
    name: "Pulse Sport",
    category: "earbuds",
    tagline: "Earbuds that stay in through the whole session",
    price: 59.99,
    colors: [
      { name: "Blackout", hex: "#16161a" },
      { name: "Volt", hex: "#d4ff00" },
    ],
    images: [img("sport-1")],
    lifestyle: img("skate-sunset"),
    description:
      "Wing tips lock Pulse Sport in place for runs, rides and kickflips. IP55 keeps out sweat and rain, and the case clips to a waistband.",
    highlights: ["Secure wing tips", "IP55 sweat + dust", "Ambient awareness", "28 hours with case"],
    features: [
      { title: "Locked in", body: "Soft silicone wings hold each bud in the ridge of your ear." },
      { title: "Hear the road", body: "Ambient mode lets traffic and teammates through when you need them." },
    ],
    specs: [
      ["Driver", "10 mm dynamic"],
      ["Battery", "7 h buds + 21 h case"],
      ["Water resistance", "IP55"],
    ],
    inBox: ["Pulse Sport earbuds", "Charging case", "3 sizes of wing tips", "USB-C cable"],
  },
  {
    slug: "pebble",
    name: "Pebble",
    category: "earbuds",
    tagline: "Tiny earbuds in a case that fits a coin pocket",
    price: 39.99,
    compareAt: 49.99,
    colors: [
      { name: "Slate", hex: "#3a3f47" },
      { name: "Sand", hex: "#d8c7a6" },
      { name: "Riso Blue", hex: "#2733ff" },
    ],
    images: [img("pebble-1")],
    lifestyle: img("life-cap"),
    description:
      "Pebble is the everyday earbud: small, easy to pair, and cheap enough to keep a spare pair in your bag.",
    highlights: ["Coin-pocket case", "One-tap pairing", "24 hours with case", "Mono mode"],
    features: [
      { title: "Small on purpose", body: "The smallest case we've made, smooth enough to live in a jeans pocket." },
      { title: "One bud or two", body: "Use either bud on its own for calls while the other charges." },
    ],
    specs: [
      ["Driver", "6 mm dynamic"],
      ["Battery", "6 h buds + 18 h case"],
      ["Water resistance", "IPX4"],
    ],
    inBox: ["Pebble earbuds", "Charging case", "USB-C cable"],
  },
  {
    slug: "plyr-9",
    name: "PLYR 9",
    category: "gaming",
    tagline: "Wireless gaming headset with a broadcast mic",
    price: 129.99,
    badge: "New",
    colors: [
      { name: "Blackout", hex: "#16161a" },
      { name: "Ghost", hex: "#f2f2f2" },
    ],
    images: [img("plyr9-1"), img("plyr-desk")],
    lifestyle: img("game-hoodie"),
    description:
      "PLYR 9 connects over a 2.4 GHz dongle for zero-lag audio and Bluetooth for your phone at the same time. The detachable mic is tuned so your squad hears you, not your keyboard.",
    highlights: ["2.4 GHz + Bluetooth at once", "Detachable broadcast mic", "Directional game EQ", "45-hour battery"],
    features: [
      { title: "Hear them first", body: "Directional EQ lifts footsteps and reloads so you know where the fight is." },
      { title: "Two connections", body: "Game on the dongle and take a call on Bluetooth without switching." },
      { title: "Clear comms", body: "Noise-gated cardioid mic with sidetone, and a flip-to-mute boom." },
    ],
    specs: [
      ["Driver", "50 mm dynamic"],
      ["Connection", "2.4 GHz USB-C dongle + Bluetooth 5.3"],
      ["Battery", "Up to 45 h"],
      ["Platforms", "PC, PlayStation, Switch, mobile"],
    ],
    inBox: ["PLYR 9 headset", "Detachable mic", "USB-C dongle", "USB-C cable"],
  },
  {
    slug: "plyr-5",
    name: "PLYR 5",
    category: "gaming",
    tagline: "Wired multi-platform headset for every console",
    price: 59.99,
    compareAt: 69.99,
    colors: [
      { name: "Black / Blue", hex: "#1d3bff" },
      { name: "Blackout", hex: "#16161a" },
    ],
    images: [img("plyr5-1")],
    lifestyle: img("game-hoodie"),
    description:
      "A light, comfortable wired headset that plugs into anything with a 3.5 mm jack. Great first headset, great spare for couch co-op.",
    highlights: ["Works on every platform", "Flip-to-mute mic", "Cooling gel cushions", "Lightweight 240 g"],
    features: [
      { title: "Plug into anything", body: "Console controller, PC, phone, Switch handheld. One cable does it." },
      { title: "Cool for long sessions", body: "Gel-infused cushions stay cooler through a night of ranked." },
    ],
    specs: [
      ["Driver", "50 mm dynamic"],
      ["Connection", "3.5 mm"],
      ["Weight", "240 g"],
    ],
    inBox: ["PLYR 5 headset", "PC splitter"],
  },
  {
    slug: "block-mini",
    name: "Block Mini",
    category: "speakers",
    tagline: "A palm-sized speaker with a strap for anywhere",
    price: 49.99,
    colors: [
      { name: "Chalk", hex: "#efefea" },
      { name: "Blackout", hex: "#16161a" },
      { name: "Flare Pink", hex: "#ff48b0" },
    ],
    images: [img("block-mini-1")],
    lifestyle: img("skate-board"),
    description:
      "Block Mini hangs off a backpack, a bike or a shower rail. It's waterproof, it floats, and you can pair two for stereo.",
    highlights: ["IP67 waterproof, floats", "12-hour battery", "Stereo pairing", "Leather strap"],
    features: [
      { title: "Goes in the water", body: "IP67 rated and buoyant, so a drop in the pool isn't the end." },
      { title: "Two is better", body: "Pair two Blocks for left/right stereo or a bigger sound." },
    ],
    specs: [
      ["Output", "5 W"],
      ["Battery", "Up to 12 h"],
      ["Water resistance", "IP67"],
    ],
    inBox: ["Block Mini speaker", "USB-C cable"],
  },
  {
    slug: "block-xl",
    name: "Block XL",
    category: "speakers",
    tagline: "Room-filling 360° sound for the whole party",
    price: 149.99,
    compareAt: 179.99,
    badge: "Limited",
    colors: [{ name: "Graphite", hex: "#2c2c30" }],
    images: [img("block-xl-1")],
    lifestyle: img("life-dance"),
    description:
      "Block XL throws sound in every direction from a woofer and three tweeters. Stand it in the middle of the room and turn it up.",
    highlights: ["360° sound", "24-hour battery", "Power bank out", "Link up to 10 speakers"],
    features: [
      { title: "No bad seat", body: "Three angled tweeters fire sound around the room, not just forward." },
      { title: "Charge your phone", body: "A USB-C out port keeps the DJ's phone alive." },
    ],
    specs: [
      ["Output", "40 W"],
      ["Battery", "Up to 24 h"],
      ["Water resistance", "IPX5"],
    ],
    inBox: ["Block XL speaker", "USB-C cable"],
  },
  {
    slug: "capsule",
    name: "Capsule",
    category: "speakers",
    tagline: "A desk speaker with a cord you can carry",
    price: 69.99,
    colors: [
      { name: "Fog", hex: "#c9ccd1" },
      { name: "Blackout", hex: "#16161a" },
    ],
    images: [img("capsule-1")],
    lifestyle: img("life-desk"),
    description:
      "Capsule sits on a desk all week and goes to the park on Saturday. Wide stereo drivers, a fabric grille, and a carry cord built in.",
    highlights: ["Stereo drivers", "16-hour battery", "Carry cord", "Speakerphone"],
    features: [
      { title: "Stereo from one box", body: "Two full-range drivers give proper left and right separation." },
      { title: "Take calls", body: "A built-in echo-cancelling mic turns it into a conference speaker." },
    ],
    specs: [
      ["Output", "2 × 8 W"],
      ["Battery", "Up to 16 h"],
      ["Water resistance", "IPX4"],
    ],
    inBox: ["Capsule speaker", "USB-C cable"],
  },
];

export const categories: { slug: string; title: string; blurb: string; banner: string }[] = [
  { slug: "all", title: "Shop all", blurb: "Every headphone, earbud, headset and speaker we make.", banner: img("life-subway") },
  { slug: "headphones", title: "Headphones", blurb: "Haptic bass, noise cancelling and wired classics.", banner: img("life-street") },
  { slug: "earbuds", title: "Earbuds", blurb: "Small, loud and built to stay in.", banner: img("life-cap") },
  { slug: "gaming", title: "Gaming", blurb: "Hear footsteps first. Be heard clearly.", banner: img("plyr-desk") },
  { slug: "speakers", title: "Speakers", blurb: "From the shower to the block party.", banner: img("life-dance") },
  { slug: "sale", title: "Sale", blurb: "Marked-down gear while stock lasts.", banner: img("pattern-pink") },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function productsFor(slug: string) {
  if (slug === "all") return products;
  if (slug === "sale") return products.filter((p) => p.compareAt);
  return products.filter((p) => p.category === slug);
}

export const money = (n: number) => `$${n.toFixed(2)}`;
export const pctOff = (p: Product) => (p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0);
