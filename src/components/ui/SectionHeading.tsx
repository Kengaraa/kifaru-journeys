import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  title: string;
  description?: string;
  /** Right-aligned action, such as a "View all" link. */
  action?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  as?: "h2" | "h1";
}

export function SectionHeading({
  title,
  description,
  action,
  tone = "light",
  className,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl">
        <Tag className={cn("type-h2", tone === "dark" ? "text-ivory" : "text-forest-950")}>
          {title}
        </Tag>
        {description ? (
          <p className={cn("type-lead mt-5 max-w-xl", tone === "dark" ? "text-ivory/75" : "text-muted")}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
