import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/site-content";
import { Reveal } from "@/components/Reveal";
import { AnimatedText } from "@/components/AnimatedText";
import { MagneticButton } from "@/components/MagneticButton";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.intro,
    openGraph: {
      title: project.title,
      description: project.intro,
      images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height }],
      type: "article",
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="px-5 pb-24 pt-32 sm:px-8 sm:pt-40 lg:px-12 lg:pb-36">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[60ch]">
            <Reveal as="div" className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              <span>{project.category}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{project.year}</span>
            </Reveal>
            <AnimatedText
              as="h1"
              text={project.title}
              delay={0.1}
              className="mt-5 text-balance font-serif text-[clamp(2.5rem,7vw,6rem)] leading-[0.98] text-foreground"
            />
          </div>

          <Reveal delay={0.2} className="flex shrink-0 flex-wrap gap-x-10 gap-y-4 text-sm">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                Client
              </span>
              <span className="mt-1 block text-foreground">{project.client}</span>
            </div>
            <div>
              <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                Services
              </span>
              <ul className="mt-1 text-foreground">
                {project.servicesProvided.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal
          delay={0.1}
          y={40}
          className="relative mt-14 aspect-[16/10] w-full overflow-hidden rounded-sm bg-surface lg:mt-20"
        >
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </Reveal>

        <Reveal className="mx-auto mt-14 max-w-[68ch] text-balance font-serif text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.3] text-foreground lg:mt-20">
          {project.intro}
        </Reveal>

        <div className="mx-auto mt-16 flex max-w-[68ch] flex-col gap-12 lg:mt-24">
          {project.body.map((section, i) => (
            <Reveal key={section.heading} delay={i * 0.05}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                {section.heading}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-foreground">{section.text}</p>
            </Reveal>
          ))}
        </div>

        {project.gallery.length > 0 && (
          <div className="mt-16 flex flex-col gap-6 lg:mt-24 lg:gap-8">
            {project.gallery[0] && (
              <Reveal y={40} className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-surface">
                <Image
                  src={project.gallery[0].src}
                  alt={project.gallery[0].alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </Reveal>
            )}
            {project.gallery.length > 1 && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
                {project.gallery.slice(1).map((image, i) => (
                  <Reveal
                    key={image.src + i}
                    delay={i * 0.08}
                    y={40}
                    className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-surface"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        )}

        <Reveal className="mt-20 flex justify-center lg:mt-28">
          <MagneticButton href="/work" variant="outline">
            View all work <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        </Reveal>
      </div>

      <nav
        aria-label="More projects"
        className="mx-auto mt-20 grid max-w-[1600px] grid-cols-1 gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:mt-28"
      >
        <Link
          href={`/work/${previous.slug}`}
          className="group flex items-center gap-4 bg-background p-8 transition-colors hover:bg-surface sm:p-10"
        >
          <ArrowLeft className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Previous
            </span>
            <h3 className="mt-2 font-serif text-2xl text-foreground">{previous.title}</h3>
          </div>
        </Link>
        <Link
          href={`/work/${next.slug}`}
          className="group flex items-center justify-between gap-4 bg-background p-8 text-right transition-colors hover:bg-surface sm:p-10"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Next
            </span>
            <h3 className="mt-2 font-serif text-2xl text-foreground">{next.title}</h3>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </nav>
    </article>
  );
}
