import Link from "next/link";
import { SmileMark } from "./SmileMark";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Hey Mr Smile — home"
      className={`group inline-flex items-center gap-2.5 font-sans ${className ?? ""}`}
    >
      <SmileMark className="h-6 w-6 shrink-0 text-foreground transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-110" />
      <span className="flex flex-col leading-[0.92] text-[0.7rem] font-semibold uppercase tracking-[0.08em] sm:text-xs">
        <span>Hey</span>
        <span>Mr</span>
        <span>Smile</span>
      </span>
    </Link>
  );
}
