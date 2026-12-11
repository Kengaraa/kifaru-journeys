"use client";

import Link from "next/link";
import { useId, useMemo, useState, type ReactNode } from "react";
import { ArrowRight, Plus, Search, SearchX, X } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { FaqCategory } from "@/data/faqs";

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Wraps search matches in <mark> so people can see why a result appeared. */
function highlight(text: string, query: string): ReactNode {
  const term = query.trim();
  if (!term) return text;
  const parts = text.split(new RegExp(`(${escapeRegExp(term)})`, "gi"));
  return parts.map((part, index) =>
    part.toLowerCase() === term.toLowerCase() ? (
      <mark key={index} className="rounded bg-gold-400/40 px-0.5 text-inherit">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function FaqExplorer({ categories }: { categories: FaqCategory[] }) {
  const searchId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>("all");
  const [open, setOpen] = useState<Set<string>>(new Set());

  const normalized = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return categories
      .filter((category) => active === "all" || category.id === active)
      .map((category) => ({
        ...category,
        faqs: category.faqs.filter(
          (faq) =>
            !normalized ||
            faq.question.toLowerCase().includes(normalized) ||
            faq.answer.toLowerCase().includes(normalized),
        ),
      }))
      .filter((category) => category.faqs.length > 0);
  }, [categories, active, normalized]);

  const total = filtered.reduce((sum, category) => sum + category.faqs.length, 0);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const category of categories) {
      map.set(
        category.id,
        category.faqs.filter(
          (faq) =>
            !normalized ||
            faq.question.toLowerCase().includes(normalized) ||
            faq.answer.toLowerCase().includes(normalized),
        ).length,
      );
    }
    return map;
  }, [categories, normalized]);
  const allCount = Array.from(counts.values()).reduce((a, b) => a + b, 0);

  const toggle = (id: string) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const tabs = [
    { id: "all", title: "All questions", count: allCount },
    ...categories.map((c) => ({ id: c.id, title: c.title, count: counts.get(c.id) ?? 0 })),
  ];

  return (
    <div>
      {/* Search */}
      <div className="relative max-w-2xl">
        <label htmlFor={searchId} className="sr-only">
          Search frequently asked questions
        </label>
        <Search
          className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search questions, for example visa, packing or malaria"
          autoComplete="off"
          className="h-14 w-full rounded-full border border-forest-900/20 bg-paper pl-14 pr-14 text-base text-forest-950 placeholder:text-muted/70 hover:border-forest-900/40 [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-forest-900/8 hover:text-forest-950"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <p className="mt-4 text-sm text-muted" role="status" aria-live="polite">
        {normalized
          ? `${total} ${total === 1 ? "result" : "results"} for "${query.trim()}"`
          : `${allCount} questions in ${categories.length} categories`}
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
        {/* Category filter */}
        <nav aria-label="FAQ categories" className="lg:sticky lg:top-28 lg:self-start">
          <ul className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
            {tabs.map((tab) => {
              const selected = tab.id === active;
              return (
                <li key={tab.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActive(tab.id)}
                    aria-pressed={selected}
                    className={cn(
                      "flex w-full items-center justify-between gap-4 rounded-full px-5 py-2.5 text-left text-[0.9375rem] font-medium transition-colors duration-300 lg:rounded-field lg:py-3",
                      selected
                        ? "bg-forest-900 text-ivory"
                        : "text-forest-900 hover:bg-forest-900/8",
                    )}
                  >
                    <span className="whitespace-nowrap">{tab.title}</span>
                    <span
                      className={cn(
                        "text-sm tabular-nums",
                        selected ? "text-ivory/70" : "text-muted",
                      )}
                    >
                      {tab.count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Questions */}
        <div className="min-w-0">
          {filtered.length === 0 ? (
            <div className="rounded-card border border-dashed border-forest-900/25 p-10 text-center">
              <SearchX className="mx-auto size-9 text-gold-600" strokeWidth={1.4} aria-hidden="true" />
              <h2 className="type-h3 mt-5 text-forest-950">No questions match your search</h2>
              <p className="mx-auto mt-3 max-w-md text-muted">
                Try a shorter or different word, or browse a category. If your question is not
                covered, ask us directly.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActive("all");
                  }}
                  className={buttonClasses("dark")}
                >
                  Clear search
                </button>
                <Link href="/contact" className={buttonClasses("outline-dark")}>
                  Ask a question
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-14">
              {filtered.map((category) => (
                <section key={category.id} aria-labelledby={`faq-cat-${category.id}`}>
                  <h2 id={`faq-cat-${category.id}`} className="type-h3 text-forest-950">
                    {category.title}
                  </h2>
                  <p className="mt-2 text-muted">{category.description}</p>

                  <ul className="mt-6 divide-y divide-forest-900/10 border-y border-forest-900/10">
                    {category.faqs.map((faq) => {
                      // Matching answers open automatically while searching.
                      const isOpen = open.has(faq.id) || Boolean(normalized);
                      const panelId = `faq-panel-${faq.id}`;
                      const buttonId = `faq-button-${faq.id}`;
                      return (
                        <li key={faq.id}>
                          <h3>
                            <button
                              id={buttonId}
                              type="button"
                              aria-expanded={isOpen}
                              aria-controls={panelId}
                              onClick={() => toggle(faq.id)}
                              className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                            >
                              <span className="font-display text-xl leading-snug text-forest-950 sm:text-[1.375rem]">
                                {highlight(faq.question, query)}
                              </span>
                              <span
                                className={cn(
                                  "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-forest-900/20 text-forest-900 transition-all duration-300 group-hover:border-forest-900",
                                  isOpen && "rotate-45 border-forest-900 bg-forest-900 text-ivory",
                                )}
                              >
                                <Plus className="size-4" aria-hidden="true" />
                              </span>
                            </button>
                          </h3>
                          <div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            inert={!isOpen}
                            className={cn(
                              "grid transition-[grid-template-rows] duration-300 ease-soft",
                              isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                            )}
                          >
                            <div className="overflow-hidden">
                              <div className="max-w-2xl pb-7 pr-12">
                                <p className="leading-relaxed text-muted">
                                  {highlight(faq.answer, query)}
                                </p>
                                {faq.link ? (
                                  <Link
                                    href={faq.link.href}
                                    tabIndex={isOpen ? 0 : -1}
                                    className="mt-4 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-forest-900 underline decoration-forest-900/30 underline-offset-4 hover:decoration-gold-500"
                                  >
                                    {faq.link.label}
                                    <ArrowRight className="size-4" aria-hidden="true" />
                                  </Link>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
