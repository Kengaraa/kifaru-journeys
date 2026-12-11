"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, MessageCircle, Phone, X } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { ctaLink, primaryNav } from "@/config/navigation";
import { siteConfig, whatsappUrl } from "@/config/site";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import type { MenuData } from "./menu-data";

interface MobileMenuProps {
  menu: MenuData;
  onClose: () => void;
}

export function MobileMenu({ menu, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  // Lock page scroll, move focus into the dialog, trap Tab, close on Escape.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const toggle = (id: string) => setExpanded((current) => (current === id ? null : id));

  return (
    <motion.div
      ref={panelRef}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-forest-950 text-ivory"
    >
      <div className="container-page flex h-[4.5rem] shrink-0 items-center justify-between">
        <Logo tone="light" />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="-mr-2 rounded-full p-2"
        >
          <X className="size-7" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile" className="container-page flex-1 py-4">
        <ul className="divide-y divide-ivory/10 border-y border-ivory/10">
          {primaryNav.map((item) => {
            const menuId = item.menu;

            if (!menuId) {
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-4 font-display text-[1.65rem] leading-tight"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }

            const isOpen = expanded === menuId;
            return (
              <li key={item.href}>
                <div className="flex items-center justify-between">
                  <Link href={item.href} className="block flex-1 py-4 font-display text-[1.65rem] leading-tight">
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggle(menuId)}
                    aria-expanded={isOpen}
                    aria-controls={`mobile-sub-${menuId}`}
                    aria-label={`${isOpen ? "Hide" : "Show"} ${item.label} links`}
                    className="rounded-full p-3"
                  >
                    <ChevronDown
                      className={cn("size-5 transition-transform duration-300", isOpen && "rotate-180")}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div
                  id={`mobile-sub-${menuId}`}
                  hidden={!isOpen}
                  className="pb-4"
                >
                  {menuId === "destinations" ? (
                    <div className="space-y-5">
                      {menu.destinationGroups.map((group) => (
                        <div key={group.title}>
                          <p className="mb-1 text-sm font-semibold text-gold-400">{group.title}</p>
                          <ul>
                            {group.items.map((destination) => (
                              <li key={destination.slug}>
                                <Link
                                  href={`/destinations/${destination.slug}`}
                                  className="block py-2 text-ivory/85"
                                >
                                  {destination.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul>
                      {menu.guideCategories.map((category) => (
                        <li key={category.href}>
                          <Link href={category.href} className="block py-2 text-ivory/85">
                            {category.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="container-page shrink-0 space-y-4 pb-8 pt-4">
        <Link href={ctaLink.href} className={cn(buttonClasses("primary", "lg"), "w-full")}>
          {ctaLink.label}
        </Link>
        <div className="grid grid-cols-2 gap-3">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonClasses("outline-light", "md"), "w-full")}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
            className={cn(buttonClasses("outline-light", "md"), "w-full")}
          >
            <Phone className="size-4" aria-hidden="true" />
            Call us
          </a>
        </div>
      </div>
    </motion.div>
  );
}
