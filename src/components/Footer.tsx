"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company, nav, footerContent } from "@/data/site-content";
import { Logo } from "./Logo";
import { SmileMark } from "./SmileMark";
import { Reveal } from "./Reveal";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-20 sm:px-8 lg:px-12 lg:pt-28">
        <Reveal as="div">
          <h2 className="text-balance whitespace-pre-line font-serif text-[clamp(2.5rem,7vw,6rem)] leading-[0.98] tracking-tight text-foreground">
            {footerContent.headline}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-12 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <Reveal delay={0.05}>
            <Logo />
            <p className="mt-5 max-w-[28ch] text-sm text-muted">
              {company.description}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Navigate
            </span>
            <ul className="mt-4 flex flex-col gap-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="mask-hover text-sm font-medium text-foreground"
                  >
                    <span className="mask-hover__inner">{item.label}</span>
                    <span className="mask-hover__clone" aria-hidden="true">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Say hello
            </span>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex items-center gap-1 font-medium text-foreground hover:text-accent"
                >
                  {company.email}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="text-muted">{company.location}</li>
              <li className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                {company.social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-muted hover:text-foreground"
                  >
                    {s.label}
                  </a>
                ))}
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              {footerContent.newsletterLabel}
            </span>
            <p className="mt-4 text-sm text-muted">{footerContent.newsletterCopy}</p>
            <NewsletterForm className="mt-4" />
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted sm:flex-row">
          <p>
            &copy; {year} {company.legalName}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            {footerContent.tagline}
            <SmileMark className="h-4 w-4 animate-[smile-bounce_3s_ease-in-out_infinite] text-accent" />
          </p>
        </div>
      </div>
    </footer>
  );
}
