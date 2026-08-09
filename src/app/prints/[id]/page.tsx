import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatedText } from "@/components/AnimatedText";
import { MagneticButton } from "@/components/MagneticButton";
import { Reveal } from "@/components/Reveal";
import {
  printCategoryTaxonomy,
  prints,
  printsCommerceConfig,
  type Print,
} from "@/data/prints-content";
import { formatDate } from "@/lib/utils";

const orientationLabels: Record<Print["orientation"], string> = {
  landscape: "Landscape",
  portrait: "Portrait",
  square: "Square",
};

const colorLabels: Record<Print["colorMode"], string> = {
  color: "Color",
  "black-and-white": "Black and white",
};

const availabilityLabels: Record<Print["availability"], string> = {
  available: "Open edition",
  "limited-edition": "Limited edition",
};

export function generateStaticParams() {
  return prints.map((print) => ({ id: print.id }));
}

function getPrint(id: string) {
  return prints.find((print) => print.id === id);
}

function formatPrice(print: Print) {
  if (print.printOptions.price === null) return "Price on request";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: print.printOptions.currency,
  }).format(print.printOptions.price);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const print = getPrint(id);
  if (!print) return {};

  const description = print.description ?? print.alt;

  return {
    title: print.title,
    description,
    openGraph: {
      title: print.title,
      description,
      images: [{ url: print.src, width: print.width, height: print.height }],
    },
  };
}

export default async function PrintPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const print = getPrint(id);
  if (!print) notFound();

  const index = prints.findIndex((item) => item.id === id);
  const previous = prints[(index - 1 + prints.length) % prints.length];
  const next = prints[(index + 1) % prints.length];
  const categories = print.categories.map(
    (category) => printCategoryTaxonomy[category].label
  );

  return (
    <article className="px-5 pb-24 pt-32 sm:px-8 sm:pt-40 lg:px-12 lg:pb-36">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)] lg:gap-16">
          <Reveal
            y={40}
            className="flex min-h-[50vh] items-center justify-center rounded-sm bg-surface p-4 sm:p-8"
          >
            <Image
              src={print.src}
              alt={print.alt}
              width={print.width}
              height={print.height}
              priority
              sizes="(min-width: 1024px) 65vw, 100vw"
              className="max-h-[82vh] h-auto w-auto max-w-full rounded-sm object-contain"
            />
          </Reveal>

          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal
              as="p"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-muted"
            >
              Fine Art Print
            </Reveal>
            <AnimatedText
              as="h1"
              text={print.title}
              delay={0.1}
              className="mt-5 text-balance font-serif text-[clamp(2.5rem,5vw,4.75rem)] leading-[1] text-foreground"
            />
            <Reveal delay={0.15} as="p" className="mt-6 text-lg leading-relaxed text-muted">
              {print.description ?? print.alt}
            </Reveal>

            <Reveal delay={0.2} className="mt-10 border-y border-border py-6">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                    Edition
                  </dt>
                  <dd className="mt-1 text-foreground">
                    {availabilityLabels[print.availability]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                    Orientation
                  </dt>
                  <dd className="mt-1 text-foreground">
                    {orientationLabels[print.orientation]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                    Color
                  </dt>
                  <dd className="mt-1 text-foreground">{colorLabels[print.colorMode]}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                    Created
                  </dt>
                  <dd className="mt-1 text-foreground">{formatDate(print.createdAt)}</dd>
                </div>
                {categories.length > 0 && (
                  <div className="col-span-2">
                    <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                      Categories
                    </dt>
                    <dd className="mt-1 text-foreground">{categories.join(", ")}</dd>
                  </div>
                )}
              </dl>
            </Reveal>

            <Reveal delay={0.25} className="mt-8">
              <p className="font-serif text-2xl text-foreground">{formatPrice(print)}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Sizes, materials, production time and shipping are confirmed with every request.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {print.availableForPrint ? (
                  <MagneticButton href={`/contact?print=${encodeURIComponent(print.id)}`}>
                    {printsCommerceConfig.requestCtaLabel}
                  </MagneticButton>
                ) : (
                  <p className="rounded-full border border-border px-6 py-4 text-sm font-semibold uppercase tracking-[0.06em] text-muted">
                    Not currently available
                  </p>
                )}
                <MagneticButton href="/prints" variant="outline">
                  All prints
                </MagneticButton>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <nav
        aria-label="More prints"
        className="mx-auto mt-20 grid max-w-[1600px] grid-cols-1 gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:mt-28"
      >
        <Link
          href={`/prints/${previous.id}`}
          className="group flex items-center gap-4 bg-background p-8 transition-colors hover:bg-surface sm:p-10"
        >
          <ArrowLeft
            className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Previous
            </span>
            <h2 className="mt-2 font-serif text-2xl text-foreground">{previous.title}</h2>
          </div>
        </Link>
        <Link
          href={`/prints/${next.id}`}
          className="group flex items-center justify-between gap-4 bg-background p-8 text-right transition-colors hover:bg-surface sm:p-10"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Next
            </span>
            <h2 className="mt-2 font-serif text-2xl text-foreground">{next.title}</h2>
          </div>
          <ArrowRight
            className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </nav>
    </article>
  );
}
