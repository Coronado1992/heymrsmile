/**
 * Hey Mr Smile — "Prints" catalog content.
 *
 * A separate content domain from `site-content.ts` (which drives the
 * portfolio/journal/brand pages). This file defines the print-shop data
 * model, the filter taxonomy, and the sample catalog.
 *
 * IMAGE REUSE: sample prints reuse the same placeholder photographs already
 * used across `projects` in `site-content.ts` (same Picsum seeds — no new
 * random images were introduced). Replace `src` with real high-resolution
 * files in `/public/images/prints/` when you have them — see README.md.
 *
 * COMMERCIAL DATA: no prices, sizes, materials, stock levels or shipping
 * times are invented anywhere in this file. `printOptions` is intentionally
 * left empty (`sizes: []`, `materials: []`, `price: null`) until you fill
 * it in — see the `printsCommerceConfig` block below.
 */

import { placeholderImage } from "./site-content";

export type Orientation = "landscape" | "portrait" | "square";
export type ColorMode = "color" | "black-and-white";
export type PrimaryCategory = "people" | "animals" | "landscapes" | "sports";
export type StockAvailability = "available" | "limited-edition";
export type ClassificationSource = "manual" | "vision-api" | "hybrid";

export type PrintClassification = {
  /** How these tags were produced. See src/lib/image-classification.ts. */
  source: ClassificationSource;
  /** Has a human confirmed these tags are correct? */
  reviewed: boolean;
  /** 0–1 confidence score from an automated provider, or null for manual tags. */
  confidence: number | null;
};

export type PrintSizeOption = {
  label: string;
  /** In the currency below. Leave the array empty until real pricing exists. */
  price: number;
};

export type PrintCommerceOptions = {
  sizes: PrintSizeOption[];
  materials: string[];
  /** Base/"from" price shown on the gallery card. Null = "Price on request". */
  price: number | null;
  currency: string;
};

export type Print = {
  id: string;
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  description?: string;
  availableForPrint: boolean;
  featured: boolean;
  createdAt: string; // YYYY-MM-DD
  orientation: Orientation;
  colorMode: ColorMode;
  availability: StockAvailability;
  categories: PrimaryCategory[];
  tags: string[];
  peopleCount?: number;
  animalTypes: string[];
  landscapeTypes: string[];
  sportTypes: string[];
  classification: PrintClassification;
  printOptions: PrintCommerceOptions;
};

export const printsIntro = {
  eyebrow: "Prints",
  heading: "Fine Art Prints",
  body: "A curated selection of photographs available as high-quality prints. Explore the collection, apply filters, and choose an image for your space.",
} as const;

/**
 * Filter taxonomy — drives PrintFilters. Adding a subcategory here makes it
 * selectable immediately; it won't match anything until a print is tagged
 * with that value in `tags`.
 */
export const printCategoryTaxonomy: Record<
  PrimaryCategory,
  { label: string; subcategories: { value: string; label: string }[] }
> = {
  people: {
    label: "People",
    subcategories: [
      { value: "one-person", label: "One person" },
      { value: "two-people", label: "Two people" },
      { value: "group", label: "Group of people" },
      { value: "children", label: "Children" },
      { value: "adults", label: "Adults" },
    ],
  },
  animals: {
    label: "Animals",
    subcategories: [
      { value: "dogs", label: "Dogs" },
      { value: "cats", label: "Cats" },
      { value: "birds", label: "Birds" },
      { value: "horses", label: "Horses" },
      { value: "wildlife", label: "Wildlife" },
      { value: "other-animals", label: "Other animals" },
    ],
  },
  landscapes: {
    label: "Landscapes",
    subcategories: [
      { value: "mountains", label: "Mountains" },
      { value: "forests", label: "Forests" },
      { value: "sea", label: "Sea" },
      { value: "lakes-rivers", label: "Lakes and rivers" },
      { value: "urban", label: "Urban landscapes" },
      { value: "countryside", label: "Countryside" },
      { value: "sunrise", label: "Sunrise" },
      { value: "sunset", label: "Sunset" },
      { value: "night", label: "Night landscapes" },
    ],
  },
  sports: {
    label: "Sports",
    subcategories: [
      { value: "football", label: "Football/soccer" },
      { value: "running", label: "Running" },
      { value: "cycling", label: "Cycling" },
      { value: "motorsport", label: "Motorsport" },
      { value: "motorcycling", label: "Motorcycling" },
      { value: "water-sports", label: "Water sports" },
      { value: "winter-sports", label: "Winter sports" },
      { value: "team-sports", label: "Team sports" },
      { value: "individual-sports", label: "Individual sports" },
      { value: "other-sports", label: "Other sports" },
    ],
  },
};

export const availabilityOptions: { value: StockAvailability; label: string }[] = [
  { value: "available", label: "Available" },
  { value: "limited-edition", label: "Limited edition" },
];

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
] as const;

export type SortValue = (typeof sortOptions)[number]["value"];

/**
 * COMMERCE CONFIGURATION — PLACEHOLDER.
 *
 * No payment provider (Stripe/Shopify/WooCommerce/etc.) is configured in
 * this project yet. Until one is connected, the site runs in "Print
 * Request" mode: visitors pick a size/material and submit an inquiry
 * instead of paying online (see /api/print-request).
 *
 * To go live with real payments:
 *   1. Fill in real values in each print's `printOptions` (sizes, materials,
 *      price, currency) in the catalog below.
 *   2. Set `printsCommerceConfig.mode` to "checkout".
 *   3. Wire src/app/api/print-request/route.ts (or a new route) up to
 *      Stripe Checkout — see the comment in that file for exactly what's
 *      needed and which environment variables to set.
 */
export const printsCommerceConfig = {
  mode: "request" as "request" | "checkout",
  requestCtaLabel: "Request This Print",
} as const;

function samplePrint(overrides: Omit<Print, "animalTypes" | "landscapeTypes" | "sportTypes"> & {
  animalTypes?: string[];
  landscapeTypes?: string[];
  sportTypes?: string[];
}): Print {
  return {
    animalTypes: [],
    landscapeTypes: [],
    sportTypes: [],
    ...overrides,
  };
}

const emptyPrintOptions: PrintCommerceOptions = {
  sizes: [],
  materials: [],
  price: null,
  currency: "USD",
};

/**
 * Sample catalog — reuses existing placeholder photographs from the main
 * portfolio (`projects` in site-content.ts) so no new random imagery was
 * introduced. Categories/tags below were assigned by hand while building
 * this feature (`classification.source: "manual"`); treat `reviewed: false`
 * entries as a to-do queue — see the "Manual review" section of README.md.
 *
 * NOTE: none of the current placeholder photos depict sports, so the
 * "Sports" filter has zero matches for now — that's expected, not a bug.
 * Add real sports photography and tag it under `categories`/`sportTypes`
 * whenever it's available.
 */
export const prints: Print[] = [
  samplePrint({
    id: "golden-cliffside-cottage",
    title: "Cliffside Cottage",
    ...placeholderImage("hms-golden-hour-cover", 1800, 2400, "A white cottage beneath a dark cliff, overlooking the sea"),
    availableForPrint: true,
    featured: true,
    createdAt: "2023-09-12",
    orientation: "portrait",
    colorMode: "color",
    availability: "available",
    categories: ["landscapes"],
    tags: ["sea", "countryside"],
    landscapeTypes: ["sea", "countryside"],
    classification: { source: "manual", reviewed: true, confidence: null },
    printOptions: emptyPrintOptions,
  }),
  samplePrint({
    id: "crowded-market-street",
    title: "Market Street",
    ...placeholderImage("hms-smile-makers-cover", 2200, 2200, "A crowded city street full of people and scooters"),
    availableForPrint: true,
    featured: false,
    createdAt: "2024-02-03",
    orientation: "square",
    colorMode: "color",
    availability: "available",
    categories: ["people", "landscapes"],
    tags: ["group", "adults", "urban"],
    landscapeTypes: ["urban"],
    classification: { source: "manual", reviewed: false, confidence: null },
    printOptions: emptyPrintOptions,
  }),
  samplePrint({
    id: "forest-hillside-cabin",
    title: "Hillside Cabin",
    ...placeholderImage("hms-sun-club-cover", 2200, 2200, "A small cabin on a green forested hillside"),
    availableForPrint: true,
    featured: false,
    createdAt: "2023-06-18",
    orientation: "square",
    colorMode: "color",
    availability: "available",
    categories: ["landscapes"],
    tags: ["forests", "countryside"],
    landscapeTypes: ["forests", "countryside"],
    classification: { source: "manual", reviewed: true, confidence: null },
    printOptions: emptyPrintOptions,
  }),
  samplePrint({
    id: "wheatfield-sunset-run",
    title: "Wheatfield at Dusk",
    ...placeholderImage("hms-faces-of-joy-cover", 1800, 2400, "Two people running through a golden wheat field at sunset"),
    availableForPrint: true,
    featured: true,
    createdAt: "2022-08-27",
    orientation: "portrait",
    colorMode: "color",
    availability: "available",
    categories: ["people", "landscapes"],
    tags: ["two-people", "adults", "sunset", "countryside"],
    peopleCount: 2,
    landscapeTypes: ["sunset", "countryside"],
    classification: { source: "manual", reviewed: true, confidence: null },
    printOptions: emptyPrintOptions,
  }),
  samplePrint({
    id: "shoreline-solitude",
    title: "Shoreline Solitude",
    ...placeholderImage("hms-good-energy-cover", 2400, 1600, "A person standing alone, looking out at the ocean"),
    availableForPrint: true,
    featured: false,
    createdAt: "2024-04-11",
    orientation: "landscape",
    colorMode: "color",
    availability: "available",
    categories: ["people", "landscapes"],
    tags: ["one-person", "adults", "sea"],
    peopleCount: 1,
    landscapeTypes: ["sea"],
    classification: { source: "manual", reviewed: false, confidence: null },
    printOptions: emptyPrintOptions,
  }),
  samplePrint({
    id: "mother-and-child-crosswalk",
    title: "Crosswalk",
    ...placeholderImage("hms-say-cheese-cover", 2400, 1600, "A parent and child sitting together on a city street"),
    availableForPrint: true,
    featured: false,
    createdAt: "2023-11-05",
    orientation: "landscape",
    colorMode: "color",
    availability: "available",
    categories: ["people", "landscapes"],
    tags: ["two-people", "children", "adults", "urban"],
    peopleCount: 2,
    landscapeTypes: ["urban"],
    classification: { source: "manual", reviewed: false, confidence: null },
    printOptions: emptyPrintOptions,
  }),
  samplePrint({
    id: "birds-over-the-bay",
    title: "Birds Over the Bay",
    ...placeholderImage("hms-weekend-people-cover", 2400, 1350, "A flock of birds flying across a teal sky"),
    availableForPrint: true,
    featured: true,
    createdAt: "2022-05-30",
    orientation: "landscape",
    colorMode: "color",
    availability: "available",
    categories: ["animals"],
    tags: ["birds"],
    animalTypes: ["birds"],
    classification: { source: "manual", reviewed: true, confidence: null },
    printOptions: emptyPrintOptions,
  }),
  samplePrint({
    id: "afternoon-in-the-grass",
    title: "Afternoon in the Grass",
    ...placeholderImage("hms-hello-sunshine-cover", 1800, 2400, "A person lying in tall grass, looking up at the sky"),
    availableForPrint: true,
    featured: false,
    createdAt: "2024-06-21",
    orientation: "portrait",
    colorMode: "color",
    availability: "available",
    categories: ["people"],
    tags: ["one-person", "adults"],
    peopleCount: 1,
    classification: { source: "manual", reviewed: false, confidence: null },
    printOptions: emptyPrintOptions,
  }),
  samplePrint({
    id: "hawk-over-the-ridgeline",
    title: "Hawk Over the Ridgeline",
    ...placeholderImage("hms-paper-trail-cover", 2400, 1600, "A bird of prey flying over a mountain ridge, black and white"),
    availableForPrint: true,
    featured: true,
    createdAt: "2021-10-14",
    orientation: "landscape",
    colorMode: "black-and-white",
    availability: "limited-edition",
    categories: ["landscapes", "animals"],
    tags: ["mountains", "birds", "wildlife"],
    landscapeTypes: ["mountains"],
    animalTypes: ["birds", "wildlife"],
    classification: { source: "manual", reviewed: true, confidence: null },
    printOptions: emptyPrintOptions,
  }),
  samplePrint({
    id: "snowline-at-dawn",
    title: "Snowline at Dawn",
    ...placeholderImage("hms-morning-ritual-cover", 2200, 2200, "Snow-capped mountains under a cloudy sky at dawn"),
    availableForPrint: true,
    featured: false,
    createdAt: "2023-01-22",
    orientation: "square",
    colorMode: "color",
    availability: "available",
    categories: ["landscapes"],
    tags: ["mountains", "sunrise"],
    landscapeTypes: ["mountains", "sunrise"],
    classification: { source: "manual", reviewed: true, confidence: null },
    printOptions: emptyPrintOptions,
  }),
  samplePrint({
    id: "stained-glass-canopy",
    title: "Stained Glass Canopy",
    ...placeholderImage("hms-happy-place-cover", 2400, 1600, "Tree branches seen through an old window with leaded glass panes"),
    availableForPrint: true,
    featured: false,
    createdAt: "2024-05-02",
    orientation: "landscape",
    colorMode: "color",
    availability: "available",
    categories: [],
    tags: [],
    classification: { source: "manual", reviewed: false, confidence: null },
    printOptions: emptyPrintOptions,
  }),
  samplePrint({
    id: "quiet-morning-still-life",
    title: "Quiet Morning",
    ...placeholderImage("hms-better-together-cover", 2400, 1350, "A still life of tea and a flower on a sunlit bed"),
    availableForPrint: false,
    featured: false,
    createdAt: "2024-03-19",
    orientation: "landscape",
    colorMode: "color",
    availability: "available",
    categories: [],
    tags: [],
    classification: { source: "manual", reviewed: false, confidence: null },
    printOptions: emptyPrintOptions,
  }),
  samplePrint({
    id: "dew-on-leaves",
    title: "Dew on Leaves",
    ...placeholderImage("hms-daydream-cover", 2200, 2200, "A close-up of dew-covered green leaves"),
    availableForPrint: false,
    featured: false,
    createdAt: "2021-07-08",
    orientation: "square",
    colorMode: "color",
    availability: "available",
    categories: [],
    tags: [],
    classification: { source: "manual", reviewed: false, confidence: null },
    printOptions: emptyPrintOptions,
  }),
  samplePrint({
    id: "clouds-and-contrails",
    title: "Clouds and Contrails",
    ...placeholderImage("hms-little-moments-cover", 1800, 2400, "Soft clouds in a pale sky with a faint contrail"),
    availableForPrint: true,
    featured: false,
    createdAt: "2022-12-01",
    orientation: "portrait",
    colorMode: "color",
    availability: "available",
    categories: ["landscapes"],
    tags: ["sunrise"],
    landscapeTypes: ["sunrise"],
    classification: { source: "manual", reviewed: false, confidence: null },
    printOptions: emptyPrintOptions,
  }),
];
