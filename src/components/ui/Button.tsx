import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "dark" | "light" | "outline-light" | "outline-dark";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-gold-500 text-forest-950 hover:bg-gold-400",
  dark: "bg-forest-900 text-ivory hover:bg-forest-800",
  light: "bg-ivory text-forest-950 hover:bg-white",
  "outline-light": "border border-ivory/50 text-ivory hover:bg-ivory hover:text-forest-950",
  "outline-dark": "border border-forest-900/30 text-forest-900 hover:bg-forest-900 hover:text-ivory",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-6 text-[0.9375rem]",
  lg: "h-14 px-8 text-base",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap",
    "transition-colors duration-300 disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonLinkProps = CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">;
type ButtonElementProps = CommonProps &
  Omit<ComponentProps<"button">, "className" | "children"> & { href?: undefined };

export function Button(props: ButtonLinkProps | ButtonElementProps) {
  const { variant = "primary", size = "md", className, children, ...rest } = props;
  const classes = buttonClasses(variant, size, className);

  if ("href" in rest && rest.href !== undefined) {
    return (
      <Link {...(rest as Omit<ComponentProps<typeof Link>, "className" | "children">)} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" {...(rest as ComponentProps<"button">)} className={classes}>
      {children}
    </button>
  );
}

/** External link styled as a button (WhatsApp, mailto, tel). */
export function ButtonAnchor({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<"a">, "className" | "children">) {
  return (
    <a {...rest} className={buttonClasses(variant, size, className)}>
      {children}
    </a>
  );
}
