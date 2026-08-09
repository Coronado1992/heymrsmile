import type { Print, PrintClassification } from "@/data/prints-content";

/**
 * Image classification architecture for the Prints catalog.
 *
 * This project has no backend/database and no vision-API credentials
 * configured. `ManualClassificationProvider` is the ACTIVE provider today —
 * it just reads back the hand-authored tags already stored on each `Print`
 * in `prints-content.ts`. No AI classification runs anywhere right now.
 *
 * `ImageClassificationService` is the seam for plugging in a real
 * computer-vision provider later (AWS Rekognition, Google Cloud Vision,
 * Azure Computer Vision, etc.) without changing any UI code. Whichever
 * provider is added MUST run server-side only — see
 * src/app/api/classify-print/route.ts for where that call belongs and
 * why it must never happen in the browser.
 *
 * Privacy rules any future provider implementation must respect:
 *   - No facial recognition, no identifying who is in a photo.
 *   - No inferring names or protected/sensitive attributes (religion,
 *     health, sexual orientation, political opinion, ethnicity, etc.).
 *   - "Children present" is an approximate visual signal only, never a
 *     precise age determination.
 *   - Results with low confidence must be written with `reviewed: false`
 *     so they enter a human review queue instead of publishing automatically.
 */

export type ClassificationInput = {
  /** Stable identifier for the image (Print.id, or a content hash/asset ID). */
  assetId: string;
  src: string;
  /** Optional cache key — e.g. an image hash or last-modified date — used to
   *  avoid reprocessing an unchanged photo. */
  versionKey?: string;
};

export type ClassificationResult = Pick<
  Print,
  "categories" | "tags" | "peopleCount" | "animalTypes" | "landscapeTypes" | "sportTypes" | "orientation" | "colorMode"
> & {
  classification: PrintClassification;
};

export interface ImageClassificationService {
  /** Human-readable provider name, surfaced in admin/debug tooling only. */
  readonly providerName: string;
  classify(input: ClassificationInput): Promise<ClassificationResult>;
}

/**
 * ACTIVE provider. Returns the classification already stored in
 * `prints-content.ts` for a given print. This is what "automatic
 * classification" means today: none — everything is manually tagged, which
 * fully satisfies the privacy rules above by construction.
 */
export class ManualClassificationProvider implements ImageClassificationService {
  readonly providerName = "manual";

  constructor(private readonly catalog: Print[]) {}

  async classify(input: ClassificationInput): Promise<ClassificationResult> {
    const print = this.catalog.find((p) => p.id === input.assetId);
    if (!print) {
      throw new Error(`ManualClassificationProvider: unknown assetId "${input.assetId}"`);
    }
    return {
      categories: print.categories,
      tags: print.tags,
      peopleCount: print.peopleCount,
      animalTypes: print.animalTypes,
      landscapeTypes: print.landscapeTypes,
      sportTypes: print.sportTypes,
      orientation: print.orientation,
      colorMode: print.colorMode,
      classification: print.classification,
    };
  }
}

/**
 * NOT ACTIVE — reference implementation only, included so a real vision
 * provider can be dropped in later with minimal changes.
 *
 * To activate:
 *   1. `npm install` whichever provider SDK you choose (none installed
 *      today — keep this file dependency-free until you do).
 *   2. Set the provider's API key as a server-only environment variable
 *      (see .env.example — e.g. VISION_API_KEY). Never prefix it with
 *      NEXT_PUBLIC_, and never import this class from a "use client" file.
 *   3. Call this only from src/app/api/classify-print/route.ts (or an
 *      offline script under scripts/), never from the browser.
 *   4. Map the provider's raw labels into the Print taxonomy
 *      (src/data/prints-content.ts → printCategoryTaxonomy), and set
 *      `reviewed: false` whenever confidence is below your threshold so
 *      results land in a review queue instead of publishing directly.
 */
export class VisionApiClassificationProvider implements ImageClassificationService {
  readonly providerName = "vision-api";

  constructor(private readonly apiKey: string) {
    if (!apiKey) {
      throw new Error(
        "VisionApiClassificationProvider requires a server-side API key. " +
          "This is a stub — no real vision API is integrated yet."
      );
    }
  }

  async classify(input: ClassificationInput): Promise<ClassificationResult> {
    void input;
    throw new Error(
      "VisionApiClassificationProvider is not implemented. This is an " +
        "architecture stub for a future computer-vision integration — see " +
        "the class-level comment for the activation steps."
    );
  }
}

/**
 * In-memory cache keyed by `${assetId}:${versionKey}` so an unchanged photo
 * is never reprocessed. A real deployment should back this with persistent
 * storage (database row, KV store, or a `classification` field written back
 * into the content file) — this Map only survives for the life of the
 * server process/request.
 */
const classificationCache = new Map<string, ClassificationResult>();

export async function classifyWithCache(
  service: ImageClassificationService,
  input: ClassificationInput
): Promise<ClassificationResult> {
  const cacheKey = `${input.assetId}:${input.versionKey ?? "static"}`;
  const cached = classificationCache.get(cacheKey);
  if (cached) return cached;

  const result = await service.classify(input);
  classificationCache.set(cacheKey, result);
  return result;
}
