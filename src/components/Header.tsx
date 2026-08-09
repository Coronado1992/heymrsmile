"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { nav } from "@/data/site-content";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const MobileMenu = dynamic(
  () => import("./MobileMenu").then((module) => module.MobileMenu),
  { ssr: false }
);

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);
  const [menuPathname, setMenuPathname] = useState(pathname);

  if (pathname !== menuPathname) {
    setMenuPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 32);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled || menuOpen
            ? "border-b border-border bg-background/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <Logo />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:flex"
          >
            {nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="mask-hover relative py-1 text-xs font-semibold uppercase tracking-[0.08em] text-foreground"
                >
                  <span className="mask-hover__inner flex items-center gap-1.5">
                    {item.label}
                    <span
                      className={`h-1 w-1 rounded-full bg-accent transition-opacity duration-300 ${
                        active ? "opacity-100" : "opacity-0"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mask-hover__clone flex items-center gap-1.5" aria-hidden="true">
                    {item.label}
                    <span className="h-1 w-1 rounded-full bg-accent opacity-0" />
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle className="hidden sm:flex" />
            <button
              type="button"
              onClick={() => {
                setMenuLoaded(true);
                setMenuOpen((value) => !value);
              }}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="relative flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full border border-border md:hidden"
            >
              <span
                className={`block h-[1.5px] w-5 bg-foreground transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-5 bg-foreground transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {menuLoaded && (
        <MobileMenu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          pathname={pathname}
        />
      )}
    </>
  );
}
