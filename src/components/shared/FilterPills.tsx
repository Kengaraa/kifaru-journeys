import Link from "next/link";
import { cn } from "@/lib/cn";

interface FilterPillsProps {
  label: string;
  items: { label: string; href: string; active: boolean }[];
}

/** Link-based filter chips. Server-rendered, so filtering works without JavaScript. */
export function FilterPills({ label, items }: FilterPillsProps) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2.5">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              aria-current={item.active ? "true" : undefined}
              className={cn(
                "inline-flex h-11 items-center rounded-full border px-5 text-[0.9375rem] font-medium transition-colors duration-300",
                item.active
                  ? "border-forest-900 bg-forest-900 text-ivory"
                  : "border-forest-900/20 text-forest-900 hover:border-forest-900",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
