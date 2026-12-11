"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { ctaLink, primaryNav } from "@/config/navigation";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { DestinationsPanel, GuidesPanel } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import type { MenuData } from "./menu-data";

type MenuId = "destinations" | "guides";

export function NavbarClient({ menu }: { menu: MenuData }) {
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedByHover = useRef(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Close menus after any navigation.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape and outside-click dismiss for the desktop menus.
  useEffect(() => {
    if (!openMenu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        headerRef.current
          ?.querySelector<HTMLButtonElement>(`[data-menu-trigger="${openMenu}"]`)
          ?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [openMenu]);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 160);
  };
  const hoverOpen = (id: MenuId | null) => (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    cancelClose();
    openedByHover.current = id !== null;
    setOpenMenu(id);
  };
  const toggleMenu = (id: MenuId) => {
    cancelClose();
    if (openedByHover.current && openMenu === id) {
      // The pointer already opened it on hover; a click should keep it open.
      openedByHover.current = false;
      return;
    }
    setOpenMenu((current) => (current === id ? null : id));
  };

  const solid = scrolled || openMenu !== null || mobileOpen;

  return (
    <>
      <header
        ref={headerRef}
        onPointerLeave={(event) => event.pointerType === "mouse" && scheduleClose()}
        onBlur={(event) => {
          const next = event.relatedTarget as Node | null;
          if (next && !event.currentTarget.contains(next)) setOpenMenu(null);
        }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color] duration-300",
          solid
            ? "border-forest-900/10 bg-ivory/95 text-forest-950 backdrop-blur-md"
            : "border-transparent bg-transparent text-ivory",
        )}
      >
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 xl:h-20">
          <Logo tone={solid ? "dark" : "light"} />

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {primaryNav.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                const menuId = item.menu;
                const isOpen = menuId !== undefined && openMenu === menuId;

                return (
                  <li
                    key={item.href}
                    className="flex items-center"
                    onPointerEnter={hoverOpen(menuId ?? null)}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "relative rounded-full py-2 text-[0.9375rem] font-medium transition-opacity duration-200 hover:opacity-100",
                        menuId ? "pl-3.5 pr-1" : "px-3.5",
                        isActive ? "opacity-100" : "opacity-85",
                        "after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold-500 after:transition-transform after:duration-300",
                        isActive && "after:scale-x-100",
                      )}
                    >
                      {item.label}
                    </Link>

                    {menuId ? (
                      <>
                        <button
                          type="button"
                          data-menu-trigger={menuId}
                          aria-label={`${item.label} menu`}
                          aria-expanded={isOpen}
                          aria-controls={`menu-${menuId}`}
                          onClick={() => toggleMenu(menuId)}
                          className="rounded-full p-1.5 opacity-85 transition-opacity hover:opacity-100"
                        >
                          <ChevronDown
                            className={cn(
                              "size-4 transition-transform duration-300",
                              isOpen && "rotate-180",
                            )}
                            aria-hidden="true"
                          />
                        </button>

                        <AnimatePresence>
                          {isOpen ? (
                            <motion.div
                              id={`menu-${menuId}`}
                              key={menuId}
                              initial={{ opacity: 0, y: -8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.2, ease: "easeOut" }}
                              onPointerEnter={() => cancelClose()}
                              className="absolute inset-x-0 top-full border-b border-forest-900/10 bg-ivory text-forest-950 shadow-panel"
                            >
                              {menuId === "destinations" ? (
                                <DestinationsPanel menu={menu} />
                              ) : (
                                <GuidesPanel menu={menu} />
                              )}
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={ctaLink.href}
              className={cn(buttonClasses("primary", "md"), "hidden sm:inline-flex")}
            >
              {ctaLink.label}
            </Link>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="-mr-2 rounded-full p-2 xl:hidden"
            >
              <Menu className="size-7" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <MobileMenu
            menu={menu}
            onClose={() => {
              setMobileOpen(false);
              menuButton.current?.focus();
            }}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}
