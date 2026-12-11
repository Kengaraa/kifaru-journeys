import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

interface TextLinkProps extends Omit<ComponentProps<typeof Link>, "className"> {
  tone?: "light" | "dark";
  className?: string;
}

/** Quiet text link with an animated underline and arrow icon. */
export function TextLink({ tone = "dark", className, children, ...props }: TextLinkProps) {
  return (
    <Link
      {...props}
      className={cn(
        "group/link inline-flex items-center gap-2 text-[0.9375rem] font-medium",
        tone === "dark" ? "text-forest-900" : "text-ivory",
        className,
      )}
    >
      <span className="border-b border-current/30 pb-0.5 transition-colors duration-300 group-hover/link:border-gold-500">
        {children}
      </span>
      <ArrowRight
        className="size-4 transition-transform duration-300 group-hover/link:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );
}
