/**
 * Hey Mr Smile — central content file.
 *
 * Everything editable about the site (copy, projects, journal entries,
 * navigation, contact info, footer) lives here. Update this file to
 * rebrand or refresh content without touching component code.
 *
 * PLACEHOLDER CONTENT: images use Lorem Picsum (Unsplash-sourced) seeded
 * placeholders and all copy is original placeholder copy written for
 * Hey Mr Smile. Replace `picsum` image objects with real assets in
 * `/public/images/` (or a CMS/CDN) before launch — see README.md.
 */

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function placeholderImage(
  seed: string,
  width: number,
  height: number,
  alt: string
): ImageAsset {
  return {
    src: `https://picsum.photos/seed/${seed}/${width}/${height}`,
    alt,
    width,
    height,
  };
}

export const company = {
  name: "Hey Mr Smile",
  shortName: "HMS",
  legalName: "Hey Mr Smile Creative Co.",
  tagline: "A creative company making joyful ideas people remember.",
  description:
    "Hey Mr Smile is an independent creative studio working across brand, photography, art direction and film — building work that feels human, looks unforgettable, and leaves people a little happier than before.",
  founded: "2016",
  email: "hello@heymrsmile.com",
  phone: "+1 (555) 019-2044",
  location: "Los Angeles, CA — working worldwide",
  addressLine: "1104 Sunny Isle Ave, Los Angeles, CA 90026",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/hey.mr.smile/" },
    { label: "LinkedIn", href: "https://linkedin.com/company/heymrsmile" },
    { label: "Twitter / X", href: "https://twitter.com/heymrsmile" },
    { label: "Vimeo", href: "https://vimeo.com/heymrsmile" },
  ],
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Prints", href: "/prints" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const services = [
  {
    title: "Brand & Identity",
    description:
      "Naming, positioning, visual systems and voice for companies who want to feel like someone, not something.",
  },
  {
    title: "Art Direction",
    description:
      "Creative direction for campaigns, launches and photo/film sets — from mood board to final cut.",
  },
  {
    title: "Photography",
    description:
      "Editorial, product and lifestyle photography built around real light and real expressions.",
  },
  {
    title: "Film & Motion",
    description:
      "Brand films, social content and short documentary work, shot and edited in-house.",
  },
  {
    title: "Social & Campaigns",
    description:
      "Strategy-led social content systems designed to travel, and to sound like you.",
  },
  {
    title: "Editorial Design",
    description:
      "Layout, typography and print/digital editorial systems for stories worth slowing down for.",
  },
] as const;

export const values = [
  {
    title: "Joy is a discipline",
    description:
      "We treat delight as a craft, not an accident — every detail is considered until it feels effortless.",
  },
  {
    title: "Human first",
    description:
      "Real people, real light, real reactions. We chase authenticity over perfection.",
  },
  {
    title: "Sweat the small stuff",
    description:
      "Kerning, cadence, color — the tiny decisions are where premium work is actually made.",
  },
  {
    title: "Say something",
    description:
      "We don't make work that's merely pretty. Every project has a point of view worth defending.",
  },
] as const;

export const process = [
  {
    step: "01",
    title: "Listen",
    description:
      "We start by understanding the real problem — not just the brief, but the business and people behind it.",
  },
  {
    step: "02",
    title: "Explore",
    description:
      "Fast, wide, unfiltered exploration. We chase a lot of bad ideas to find the handful of great ones.",
  },
  {
    step: "03",
    title: "Sharpen",
    description:
      "We narrow, refine and pressure-test the strongest direction until it's unmistakably right.",
  },
  {
    step: "04",
    title: "Make",
    description:
      "Production, shoot days, edits and builds — where the idea becomes something real.",
  },
  {
    step: "05",
    title: "Deliver & learn",
    description:
      "We ship, measure, and stay close — great creative keeps working long after launch day.",
  },
] as const;

export type Photographer = {
  slug: string;
  name: string;
  image: { src: string; alt: string };
  bio: string;
  /**
   * Optional fields — only render when set. Fill these in with real
   * information whenever it's available; leave `undefined` (or omit)
   * rather than guessing, and the "About" page will simply skip them.
   */
  location?: string;
  specialty?: string;
  startYear?: string;
  link?: { label: string; href: string };
};

export const photographersIntro = {
  eyebrow: "About Hey Mr Smile",
  heading: "About Us",
  body: "We're two photographers united by a desire to look at the world more closely. Though each of us has our own perspective, we share an interest in authentic images, real stories, and moments worth preserving.",
} as const;

export const photographers: Photographer[] = [
  {
    slug: "daniel-coronado",
    name: "Daniel Coronado",
    image: {
      src: "/images/about/daniel-coronado.jpg",
      alt: "Portrait of Daniel Coronado",
    },
    bio: "Daniel Coronado got into photography out of a desire to capture places, people, and moments in a more personal way. Over time, the camera became a way to notice small details, experiment with new perspectives, and turn experiences into visual stories.",
    // location, specialty, startYear, link: fill in once the real information is available.
  },
  {
    slug: "don",
    name: "Don",
    image: {
      src: "/images/about/don.jpg",
      alt: "Portrait of Don",
    },
    bio: "Don found in photography a way to explore everyday life and preserve moments that might otherwise go unnoticed. His journey began spontaneously and has grown through practice, curiosity, and the pursuit of a visual language all his own.",
    // location, specialty, startYear, link: fill in once the real information is available.
  },
];

export const clients = [
  "Northbound Coffee",
  "Sundial Studios",
  "Fable & Fern",
  "Basecamp Goods",
  "Lighthouse Bank",
  "Yonder Travel",
  "Paper Kite",
  "Homegrown Foods",
  "Marlowe & Co.",
  "Bright Line Media",
] as const;

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  client: string;
  servicesProvided: string[];
  ratio: "landscape" | "portrait" | "square" | "wide";
  featured?: boolean;
  accent?: string;
  cover: ImageAsset;
  gallery: ImageAsset[];
  intro: string;
  body: { heading: string; text: string }[];
};

export const projects: Project[] = [
  {
    slug: "the-happy-place",
    title: "The Happy Place",
    category: "Brand Campaign",
    year: "2024",
    client: "Northbound Coffee",
    servicesProvided: ["Art Direction", "Photography", "Campaign Strategy"],
    ratio: "landscape",
    featured: true,
    accent: "#F4C542",
    cover: placeholderImage("hms-happy-place-cover", 2400, 1600, "Warm editorial photograph from The Happy Place brand campaign"),
    gallery: [
      placeholderImage("hms-happy-place-1", 1920, 2400, "Portrait shot from The Happy Place campaign"),
      placeholderImage("hms-happy-place-2", 2400, 1600, "Wide lifestyle shot from The Happy Place campaign"),
      placeholderImage("hms-happy-place-3", 2200, 2200, "Detail shot from The Happy Place campaign"),
    ],
    intro:
      "Northbound Coffee asked us to make their neighborhood cafés feel like the best part of someone's morning — so we built a campaign around the small, specific joys of a coffee run.",
    body: [
      {
        heading: "The brief",
        text: "Northbound had the product and the locations. What they didn't have was a reason for people to talk about them. We were asked to give the brand a point of view worth sharing, without losing the warmth that made the cafés special in the first place.",
      },
      {
        heading: "The approach",
        text: "We spent three mornings simply watching regulars — the order they never had to say out loud, the bench they always sat on. The campaign became a love letter to that familiarity, shot entirely with natural light and real customers instead of models.",
      },
      {
        heading: "The result",
        text: "The campaign ran across six cities and became Northbound's best-performing brand work to date, with foot traffic up double digits in every market it touched.",
      },
    ],
  },
  {
    slug: "golden-hour",
    title: "Golden Hour",
    category: "Photography",
    year: "2023",
    client: "Sundial Studios",
    servicesProvided: ["Photography", "Retouching"],
    ratio: "portrait",
    cover: placeholderImage("hms-golden-hour-cover", 1800, 2400, "Golden hour portrait photography"),
    gallery: [
      placeholderImage("hms-golden-hour-1", 2400, 1600, "Wide golden hour landscape shot"),
      placeholderImage("hms-golden-hour-2", 1800, 2400, "Backlit portrait during golden hour"),
    ],
    intro:
      "A personal-turned-commercial photo series exploring the last hour of light — commissioned by Sundial Studios for their seasonal lookbook.",
    body: [
      {
        heading: "The brief",
        text: "Sundial wanted imagery that felt less like product photography and more like memory — soft, warm, slightly overexposed, the way good afternoons actually feel.",
      },
      {
        heading: "The approach",
        text: "We shot only in the final ninety minutes of daylight across four locations, chasing the same warm haze in every frame to build a cohesive, unmistakably 'golden hour' visual language.",
      },
    ],
  },
  {
    slug: "smile-makers",
    title: "Smile Makers",
    category: "Art Direction",
    year: "2024",
    client: "Fable & Fern",
    servicesProvided: ["Art Direction", "Set Design"],
    ratio: "square",
    cover: placeholderImage("hms-smile-makers-cover", 2200, 2200, "Bold art direction still life"),
    gallery: [
      placeholderImage("hms-smile-makers-1", 2200, 2200, "Colorful product arrangement"),
      placeholderImage("hms-smile-makers-2", 2400, 1600, "Wide set photograph"),
    ],
    intro:
      "Fable & Fern needed a visual identity for a product launch that felt playful without tipping into novelty. We art directed every frame, prop and gesture.",
    body: [
      {
        heading: "The brief",
        text: "Launch photography for a line that needed to feel premium and fun in equal measure — a hard balance for a category that usually picks one or the other.",
      },
      {
        heading: "The approach",
        text: "We built a restrained color system around three accent tones and let the products do the talking, using playful composition rather than loud styling to carry the personality.",
      },
    ],
  },
  {
    slug: "little-moments",
    title: "Little Moments",
    category: "Editorial",
    year: "2022",
    client: "Homegrown Foods",
    servicesProvided: ["Editorial Design", "Photography"],
    ratio: "portrait",
    cover: placeholderImage("hms-little-moments-cover", 1800, 2400, "Editorial food and lifestyle photography"),
    gallery: [
      placeholderImage("hms-little-moments-1", 2400, 1600, "Editorial spread photography"),
      placeholderImage("hms-little-moments-2", 1800, 2400, "Close detail editorial shot"),
    ],
    intro:
      "A quarterly print editorial for Homegrown Foods, built around the ordinary rituals that make a house feel like home.",
    body: [
      {
        heading: "The brief",
        text: "Homegrown wanted their print magazine to feel like something worth keeping on the coffee table, not recycling after one read.",
      },
      {
        heading: "The approach",
        text: "We paired unhurried photography with generous whitespace and a typographic system built for long-form reading, treating the magazine as a design object in its own right.",
      },
    ],
  },
  {
    slug: "better-together",
    title: "Better Together",
    category: "Brand Film",
    year: "2024",
    client: "Basecamp Goods",
    servicesProvided: ["Film & Motion", "Creative Direction", "Sound Design"],
    ratio: "wide",
    featured: true,
    accent: "#F4C542",
    cover: placeholderImage("hms-better-together-cover", 2400, 1350, "Cinematic still from Better Together brand film"),
    gallery: [
      placeholderImage("hms-better-together-1", 2400, 1350, "Wide cinematic still"),
      placeholderImage("hms-better-together-2", 1800, 2400, "Portrait frame grab from the film"),
      placeholderImage("hms-better-together-3", 2400, 1600, "Behind the scenes photograph"),
    ],
    intro:
      "A three-minute brand film for Basecamp Goods about the friends and strangers who make a trip worth taking — shot over five days in the Pacific Northwest.",
    body: [
      {
        heading: "The brief",
        text: "Basecamp wanted a hero film that moved beyond gear-focused advertising and told a story about the people who use it.",
      },
      {
        heading: "The approach",
        text: "We cast real customers instead of actors, shot mostly handheld, and let unscripted conversation carry the film — polishing in the edit rather than on set.",
      },
      {
        heading: "The result",
        text: "The film became Basecamp's most-shared piece of content of the year and was later shortlisted for a regional craft award.",
      },
    ],
  },
  {
    slug: "sun-club",
    title: "Sun Club",
    category: "Identity",
    year: "2023",
    client: "Yonder Travel",
    servicesProvided: ["Brand & Identity", "Naming"],
    ratio: "square",
    cover: placeholderImage("hms-sun-club-cover", 2200, 2200, "Bold sun-inspired brand identity mark"),
    gallery: [
      placeholderImage("hms-sun-club-1", 2200, 2200, "Identity applications on packaging"),
      placeholderImage("hms-sun-club-2", 2400, 1600, "Environmental brand photography"),
    ],
    intro:
      "A full identity build for Yonder Travel's new membership tier, Sun Club — from naming through to the final mark.",
    body: [
      {
        heading: "The brief",
        text: "Yonder needed a sub-brand that felt distinct from the parent identity but unmistakably part of the same family.",
      },
      {
        heading: "The approach",
        text: "We built the mark around a single confident sun form, simple enough to work as a two-color embroidery patch and a full campaign key visual alike.",
      },
    ],
  },
  {
    slug: "faces-of-joy",
    title: "Faces of Joy",
    category: "Portrait Series",
    year: "2022",
    client: "Marlowe & Co.",
    servicesProvided: ["Photography", "Casting"],
    ratio: "portrait",
    cover: placeholderImage("hms-faces-of-joy-cover", 1800, 2400, "Portrait series exploring genuine expressions of joy"),
    gallery: [
      placeholderImage("hms-faces-of-joy-1", 1800, 2400, "Close portrait, natural light"),
      placeholderImage("hms-faces-of-joy-2", 1800, 2400, "Second portrait in the series"),
    ],
    intro:
      "Thirty strangers, one question — 'what made you smile this week?' — and a single portrait each. A self-initiated study that became one of our most-requested prints.",
    body: [
      {
        heading: "The idea",
        text: "We wanted to see what happened when the subject answered before the shutter clicked, rather than performing for the camera.",
      },
      {
        heading: "The approach",
        text: "No direction, no posing — just the honest half-second after someone finishes telling you something that made them happy.",
      },
    ],
  },
  {
    slug: "good-energy",
    title: "Good Energy",
    category: "Social Campaign",
    year: "2024",
    client: "Bright Line Media",
    servicesProvided: ["Social & Campaigns", "Content Direction"],
    ratio: "landscape",
    cover: placeholderImage("hms-good-energy-cover", 2400, 1600, "Vibrant social campaign photography"),
    gallery: [
      placeholderImage("hms-good-energy-1", 2400, 1600, "Social content grid photograph"),
      placeholderImage("hms-good-energy-2", 2200, 2200, "Square social asset"),
    ],
    intro:
      "A six-week always-on social system for Bright Line Media, designed to be produced fast without ever looking rushed.",
    body: [
      {
        heading: "The brief",
        text: "Bright Line needed a repeatable content system their in-house team could run independently after launch.",
      },
      {
        heading: "The approach",
        text: "We designed a modular shot list and template system so every post shared the same DNA, whether it was shot on a phone or a full crew day.",
      },
    ],
  },
  {
    slug: "daydream",
    title: "Daydream",
    category: "Personal Project",
    year: "2021",
    client: "Self-initiated",
    servicesProvided: ["Photography", "Art Direction"],
    ratio: "square",
    cover: placeholderImage("hms-daydream-cover", 2200, 2200, "Dreamlike self-initiated photography project"),
    gallery: [
      placeholderImage("hms-daydream-1", 2200, 2200, "Soft focus dreamlike frame"),
      placeholderImage("hms-daydream-2", 2400, 1600, "Wide dreamlike landscape"),
    ],
    intro:
      "A slow, unbriefed personal project shot over a single summer — no client, no deadline, just an excuse to keep our eye sharp between commissions.",
    body: [
      {
        heading: "The idea",
        text: "Every studio needs a project with no stakeholders. Daydream became ours — a way to test ideas we'd never risk on a client's dime.",
      },
      {
        heading: "What came of it",
        text: "Two frames from the series later became the visual seed for the Golden Hour commission the following year.",
      },
    ],
  },
  {
    slug: "say-cheese",
    title: "Say Cheese",
    category: "Product Photography",
    year: "2023",
    client: "Paper Kite",
    servicesProvided: ["Photography", "Retouching", "Styling"],
    ratio: "landscape",
    cover: placeholderImage("hms-say-cheese-cover", 2400, 1600, "Clean, playful product photography"),
    gallery: [
      placeholderImage("hms-say-cheese-1", 2400, 1600, "Studio product photograph"),
      placeholderImage("hms-say-cheese-2", 2200, 2200, "Detail product shot"),
    ],
    intro:
      "A full catalog shoot for Paper Kite's spring line, built to make functional products feel like the best part of someone's day.",
    body: [
      {
        heading: "The brief",
        text: "Paper Kite wanted catalog imagery with enough personality to double as social content, without a second shoot day.",
      },
      {
        heading: "The approach",
        text: "We built a lightweight, colorful set that could be re-dressed in minutes, letting us shoot both the formal catalog angles and looser lifestyle crops in a single day.",
      },
    ],
  },
  {
    slug: "weekend-people",
    title: "Weekend People",
    category: "Lifestyle",
    year: "2022",
    client: "Lighthouse Bank",
    servicesProvided: ["Photography", "Casting", "Location Scouting"],
    ratio: "wide",
    cover: placeholderImage("hms-weekend-people-cover", 2400, 1350, "Relaxed lifestyle photography, wide format"),
    gallery: [
      placeholderImage("hms-weekend-people-1", 2400, 1350, "Wide lifestyle scene"),
      placeholderImage("hms-weekend-people-2", 1800, 2400, "Portrait lifestyle frame"),
    ],
    intro:
      "Lighthouse Bank wanted their community imagery to look like Saturday, not stock photography. We spent three weekends finding out what that meant.",
    body: [
      {
        heading: "The brief",
        text: "Replace generic financial-services stock imagery with something that felt like the bank's actual community.",
      },
      {
        heading: "The approach",
        text: "We cast entirely from real customers and shot only on weekends, in the places they'd already planned to be.",
      },
    ],
  },
  {
    slug: "hello-sunshine",
    title: "Hello Sunshine",
    category: "Creative Direction",
    year: "2024",
    client: "Sundial Studios",
    servicesProvided: ["Creative Direction", "Art Direction", "Campaign Strategy"],
    ratio: "portrait",
    featured: true,
    accent: "#F4C542",
    cover: placeholderImage("hms-hello-sunshine-cover", 1800, 2400, "Bright, sunlit creative direction still"),
    gallery: [
      placeholderImage("hms-hello-sunshine-1", 1800, 2400, "Sunlit portrait frame"),
      placeholderImage("hms-hello-sunshine-2", 2400, 1600, "Wide sunlit set photograph"),
      placeholderImage("hms-hello-sunshine-3", 2200, 2200, "Detail shot from the campaign"),
    ],
    intro:
      "Full creative direction for Sundial Studios' biggest launch to date — from mood board to final key visual, across print, digital and out-of-home.",
    body: [
      {
        heading: "The brief",
        text: "Sundial needed one studio to own the entire creative vision across five deliverable formats without losing consistency.",
      },
      {
        heading: "The approach",
        text: "We built a single 'golden light' visual thesis early and pressure-tested every format against it before a single frame was shot.",
      },
      {
        heading: "The result",
        text: "The campaign launched simultaneously across all five formats with zero visual drift — a first for the brand.",
      },
    ],
  },
  {
    slug: "paper-trail",
    title: "Paper Trail",
    category: "Editorial Design",
    year: "2021",
    client: "Marlowe & Co.",
    servicesProvided: ["Editorial Design", "Typography"],
    ratio: "landscape",
    cover: placeholderImage("hms-paper-trail-cover", 2400, 1600, "Editorial layout and typography detail"),
    gallery: [
      placeholderImage("hms-paper-trail-1", 2400, 1600, "Print spread photograph"),
      placeholderImage("hms-paper-trail-2", 2200, 2200, "Typography detail shot"),
    ],
    intro:
      "A ground-up editorial system for Marlowe & Co.'s annual report — built to make dense information feel like a good read.",
    body: [
      {
        heading: "The brief",
        text: "Turn a mandatory annual report into something stakeholders would actually want to open.",
      },
      {
        heading: "The approach",
        text: "We built a flexible grid and a restrained two-typeface system, then spent most of our time on the small transitions between data and narrative.",
      },
    ],
  },
  {
    slug: "morning-ritual",
    title: "Morning Ritual",
    category: "Brand Film",
    year: "2023",
    client: "Northbound Coffee",
    servicesProvided: ["Film & Motion", "Sound Design"],
    ratio: "square",
    cover: placeholderImage("hms-morning-ritual-cover", 2200, 2200, "Still frame from Morning Ritual brand film"),
    gallery: [
      placeholderImage("hms-morning-ritual-1", 2200, 2200, "Square film still"),
      placeholderImage("hms-morning-ritual-2", 2400, 1600, "Wide film still"),
    ],
    intro:
      "A quiet, dialogue-free short for Northbound Coffee about the first ten minutes of the day — no voiceover, no product shots, just the ritual.",
    body: [
      {
        heading: "The brief",
        text: "A short film for in-café screens that customers wouldn't tune out after the first three seconds.",
      },
      {
        heading: "The approach",
        text: "We stripped the brief down to a single idea — stillness — and let ambient sound design do the work a script usually would.",
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export type JournalBlock =
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "image"; image: ImageAsset };

export type JournalEntry = {
  slug: string;
  title: string;
  date: string; // ISO
  category: string;
  excerpt: string;
  readTime: string;
  cover: ImageAsset;
  pullQuote: string;
  body: JournalBlock[];
};

export const journalEntries: JournalEntry[] = [
  {
    slug: "why-joy-is-a-strategy",
    title: "Why Joy Is a Strategy, Not a Mood",
    date: "2026-06-02",
    category: "Perspective",
    excerpt:
      "We keep hearing 'joy' treated like a nice-to-have, layered on at the end of a project once the strategy is already locked. We think that's backwards.",
    readTime: "5 min read",
    cover: placeholderImage("hms-journal-joy-strategy", 2400, 1600, "Warm editorial photograph representing joyful brand strategy"),
    pullQuote:
      "Joy isn't decoration on top of strategy. Handled well, it is the strategy.",
    body: [
      { type: "paragraph", text: "Every brief we get eventually asks the same underlying question: how do we make people feel something real about this thing we're selling? Most teams answer that question last, after the positioning deck and the messaging matrix. We've started answering it first." },
      { type: "quote", text: "Joy isn't decoration on top of strategy. Handled well, it is the strategy.", attribution: "Hey Mr Smile" },
      { type: "image", image: placeholderImage("hms-journal-joy-1", 2400, 1600, "Candid photograph of people laughing together") },
      { type: "paragraph", text: "The brands people talk about unprompted are rarely the ones with the cleverest positioning line. They're the ones that made someone feel something specific — surprised, seen, delighted — and then repeated that feeling consistently enough to become recognizable." },
      { type: "paragraph", text: "That's not a mood board problem. It's a systems problem. Which is why we treat 'how does this make someone feel' as a strategic input with the same weight as market position or price point — not a finishing coat applied after the real decisions are made." },
    ],
  },
  {
    slug: "inside-the-making-of-golden-hour",
    title: "Inside the Making of Golden Hour",
    date: "2026-05-14",
    category: "Behind the Scenes",
    excerpt:
      "A look at how a personal photo series became one of our most requested commercial shoots — and what changed (and didn't) along the way.",
    readTime: "4 min read",
    cover: placeholderImage("hms-journal-golden-hour", 2400, 1600, "Behind the scenes photograph from a golden hour shoot"),
    pullQuote: "We didn't chase perfect light. We chased the ninety minutes before it disappeared.",
    body: [
      { type: "paragraph", text: "Golden Hour started as a stubborn refusal to shoot studio lighting for an entire month. What we found in that stubbornness ended up becoming a full commercial series for Sundial Studios a year later." },
      { type: "image", image: placeholderImage("hms-journal-golden-hour-1", 2400, 1600, "Wide shot of golden hour location scouting") },
      { type: "paragraph", text: "The constraint was simple: everything had to be shot in the final ninety minutes before sunset, no exceptions, no supplemental lighting. That constraint forced faster decisions, tighter crews, and — somewhat to our surprise — more emotionally honest frames." },
      { type: "quote", text: "We didn't chase perfect light. We chased the ninety minutes before it disappeared.", attribution: "Hey Mr Smile" },
      { type: "paragraph", text: "When Sundial saw the original personal series, they didn't ask us to recreate it in studio. They asked us to do exactly what we'd already done, at a larger scale. That's the version of a client relationship we're always hoping for." },
    ],
  },
  {
    slug: "five-rules-for-directing-real-smiles",
    title: "Five Rules for Directing Real Smiles",
    date: "2026-04-22",
    category: "Craft",
    excerpt:
      "Directing an authentic expression on command is one of the hardest things to do on a shoot day. Here's what actually works for us.",
    readTime: "6 min read",
    cover: placeholderImage("hms-journal-real-smiles", 2400, 1600, "Candid portrait of a genuine laugh"),
    pullQuote: "Never ask someone to smile. Ask them to remember something.",
    body: [
      { type: "paragraph", text: "'Give me a big smile' is the fastest way to get the worst possible expression from a subject. After a decade of portrait and lifestyle work, here are the five things we actually rely on." },
      { type: "paragraph", text: "First: never ask for the expression directly. Ask for the memory, the reaction, the inside joke — the expression follows on its own, and it's always more specific than anything you could direct literally." },
      { type: "image", image: placeholderImage("hms-journal-smiles-1", 2400, 1600, "Photographer directing a subject on set") },
      { type: "paragraph", text: "Second: shoot through the 'fake' moment, not around it. The genuine reaction is almost always one or two frames after the performed one — patience in the edit matters as much as direction on set." },
      { type: "quote", text: "Never ask someone to smile. Ask them to remember something.", attribution: "Hey Mr Smile" },
      { type: "paragraph", text: "The remaining three rules are about pacing, crew size, and music on set — small logistics that add up to the difference between a performed smile and a real one." },
    ],
  },
  {
    slug: "field-guide-to-better-brand-photography",
    title: "A Field Guide to Better Brand Photography",
    date: "2026-03-18",
    category: "Guide",
    excerpt:
      "A practical checklist we hand to in-house marketing teams who shoot their own day-to-day content between commissioned shoots.",
    readTime: "7 min read",
    cover: placeholderImage("hms-journal-field-guide", 2400, 1600, "Camera and lighting equipment on a shoot day"),
    pullQuote: "Consistency beats production value almost every time.",
    body: [
      { type: "paragraph", text: "Most in-house teams don't need a bigger camera. They need a system. This is the abbreviated version of the guide we hand every retainer client for the days we're not on set with them." },
      { type: "paragraph", text: "Light direction, framing habits, and color consistency matter more than resolution. A phone shot with a repeatable process will always outperform an inconsistent shoot on professional gear." },
      { type: "quote", text: "Consistency beats production value almost every time.", attribution: "Hey Mr Smile" },
      { type: "image", image: placeholderImage("hms-journal-field-guide-1", 2400, 1600, "Simple lighting setup for consistent brand photography") },
      { type: "paragraph", text: "The full guide covers our exact preset workflow, a five-minute lighting checklist, and the three framing rules we never break — available as a download for retainer clients." },
    ],
  },
  {
    slug: "what-we-learned-making-better-together",
    title: "What We Learned Making Better Together",
    date: "2026-02-09",
    category: "Case Study",
    excerpt:
      "A behind-the-scenes breakdown of the five-day shoot for Basecamp Goods' hero brand film, including what we'd do differently.",
    readTime: "8 min read",
    cover: placeholderImage("hms-journal-better-together", 2400, 1600, "Behind the scenes photograph from a film shoot"),
    pullQuote: "The best line in the film wasn't written. It was overheard.",
    body: [
      { type: "paragraph", text: "Better Together was shot over five days across three Pacific Northwest locations with a crew of six and zero professional actors. Here's what actually happened behind the camera." },
      { type: "image", image: placeholderImage("hms-journal-better-together-1", 2400, 1600, "Crew setting up a shot outdoors") },
      { type: "paragraph", text: "We cast entirely from Basecamp's real customer base, which meant throwing out the traditional script three days before the shoot and replacing it with loose conversational prompts instead." },
      { type: "quote", text: "The best line in the film wasn't written. It was overheard.", attribution: "Hey Mr Smile" },
      { type: "paragraph", text: "The trade-off: far more raw footage to sort through in the edit. The payoff: a film that felt observed rather than produced, which was the entire point." },
    ],
  },
  {
    slug: "the-case-for-slowing-down-creative-work",
    title: "The Case for Slowing Down Creative Work",
    date: "2026-01-20",
    category: "Perspective",
    excerpt:
      "Faster isn't always better. A short argument for building more room into the creative process than the industry usually allows.",
    readTime: "5 min read",
    cover: placeholderImage("hms-journal-slow-down", 2400, 1600, "Quiet, contemplative studio workspace photograph"),
    pullQuote: "Every project we're still proud of years later had one thing in common: time.",
    body: [
      { type: "paragraph", text: "The industry default is to compress. Faster timelines, faster approvals, faster turnarounds. We've found the opposite instinct — building in deliberate slack — produces work we're still proud of years later." },
      { type: "paragraph", text: "Slack isn't the same as slowness. It's the room to notice the better idea on day four instead of locking the first workable one on day one." },
      { type: "quote", text: "Every project we're still proud of years later had one thing in common: time.", attribution: "Hey Mr Smile" },
      { type: "image", image: placeholderImage("hms-journal-slow-down-1", 2400, 1600, "Studio team reviewing work at a table") },
      { type: "paragraph", text: "It's a harder case to make to a procurement team than a portfolio. But the portfolio is the evidence, and we're comfortable making the trade every time we can." },
    ],
  },
];

export const recentJournalEntries = journalEntries.slice(0, 3);

export const contactInfo = {
  heading: "Let's make something people will smile about.",
  supportingCopy:
    "Have a project, collaboration or wonderfully strange idea? We'd love to hear it.",
  email: company.email,
  location: company.location,
  instagram: "@hey.mr.smile",
  projectTypes: [
    "Brand & Identity",
    "Photography",
    "Film & Motion",
    "Art Direction",
    "Social & Campaigns",
    "Something else",
  ],
  budgetRanges: [
    "Under $10k",
    "$10k – $25k",
    "$25k – $75k",
    "$75k+",
    "Not sure yet",
  ],
} as const;

export const footerContent = {
  headline: "Come for the ideas,\nstay for the smiles.",
  tagline: "Made with good energy.",
  newsletterLabel: "Join the newsletter",
  newsletterCopy: "Occasional notes on new work, no more than once a month.",
} as const;

export const seoDefaults = {
  siteUrl: "https://www.heymrsmile.com",
  title: "Hey Mr Smile — Creative Studio",
  titleTemplate: "%s — Hey Mr Smile",
  description: company.description,
  ogImage: "/og-image.png",
} as const;
