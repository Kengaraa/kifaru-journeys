import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/** Brand mark: an acacia silhouette on a sun disc, drawn as a vector. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={cn("size-9", className)}>
      <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth="1.25" opacity="0.55" />
      <circle cx="26.5" cy="12.5" r="3.2" fill="var(--color-gold-500)" />
      <path
        d="M9 15.2c3.2-3 7.2-4.2 11-4.2s7.6 1.2 10.8 4.2c-3.2-1-7-1.5-10.8-1.5s-7.8.5-11 1.5Z"
        fill="currentColor"
      />
      <path d="M20 14v14.5M20 22l-5 4M20 20l5.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 30.5h24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
}

export function Logo({ tone = "dark", className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn(
        "group inline-flex items-center gap-3 transition-colors duration-300",
        tone === "light" ? "text-ivory" : "text-forest-900",
        className,
      )}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.375rem] tracking-tight">{siteConfig.name}</span>
        <span className="mt-1 text-[0.72rem] tracking-wide opacity-70">{siteConfig.tagline}</span>
      </span>
    </Link>
  );
}
