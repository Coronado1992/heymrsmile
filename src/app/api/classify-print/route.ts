import { NextResponse } from "next/server";
import { z } from "zod";
import { prints } from "@/data/prints-content";
import {
  ManualClassificationProvider,
  classifyWithCache,
  type ImageClassificationService,
} from "@/lib/image-classification";

/**
 * Server-side classification endpoint.
 *
 * This is the ONLY place a computer-vision API call should ever be made —
 * never from client components, never with a NEXT_PUBLIC_-prefixed key.
 * Today it just wraps `ManualClassificationProvider`, i.e. it returns the
 * hand-authored tags already stored in prints-content.ts. No AI runs here
 * yet; this route exists so a real provider can be wired in later without
 * touching any frontend code (see VisionApiClassificationProvider in
 * src/lib/image-classification.ts for the activation steps).
 *
 * Example future wiring, once a provider + VISION_API_KEY are configured:
 *
 *   const apiKey = process.env.VISION_API_KEY;
 *   const service: ImageClassificationService = apiKey
 *     ? new VisionApiClassificationProvider(apiKey)
 *     : new ManualClassificationProvider(prints);
 */
const requestSchema = z.object({
  assetId: z.string().min(1),
  versionKey: z.string().optional(),
});

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = requestSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const service: ImageClassificationService = new ManualClassificationProvider(prints);
  const print = prints.find((item) => item.id === parsed.data.assetId);

  if (!print) {
    return NextResponse.json(
      { ok: false, error: "Unknown assetId — nothing to classify." },
      { status: 404 }
    );
  }

  try {
    const result = await classifyWithCache(service, {
      ...parsed.data,
      src: print.src,
    });
    return NextResponse.json({ ok: true, provider: service.providerName, result });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unknown assetId — nothing to classify." },
      { status: 404 }
    );
  }
}
