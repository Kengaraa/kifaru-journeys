import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { ArticleCard, formatDate } from "@/components/cards/ArticleCard";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { absoluteUrl, siteConfig } from "@/config/site";
import { getImage } from "@/data/images";
import { getDestination, getGuide, getGuides } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return buildMetadata({
    title: guide.title,
    description: guide.excerpt,
    path: `/guides/${guide.slug}`,
    image: guide.image,
    type: "article",
  });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = getGuides()
    .filter((g) => g.slug !== guide.slug)
    .sort((a, b) => Number(b.category === guide.category) - Number(a.category === guide.category))
    .slice(0, 3);
  const destinations = guide.relatedDestinations.flatMap((s) => {
    const d = getDestination(s);
    return d ? [d] : [];
  });

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.excerpt,
          datePublished: guide.publishedAt,
          image: getImage(guide.image, 1200).src,
          mainEntityOfPage: absoluteUrl(`/guides/${guide.slug}`),
          publisher: { "@type": "Organization", name: siteConfig.name },
        }}
      />
      <PageHero
        title={guide.title}
        image={guide.image}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Travel guides", href: "/guides" },
          { label: guide.category },
        ]}
      >
        <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-ivory/80">
          <time dateTime={guide.publishedAt}>{formatDate(guide.publishedAt)}</time>
          <span className="inline-flex items-center gap-2">
            <Clock className="size-4 text-gold-400" aria-hidden="true" />
            {guide.readingMinutes} min read
          </span>
        </p>
      </PageHero>

      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-20">
          <nav aria-label="Table of contents" className="h-fit lg:sticky lg:top-28">
            <p className="font-display text-xl text-forest-950">In this guide</p>
            <ul className="mt-4 space-y-1 border-l border-forest-900/15">
              {guide.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[0.9375rem] text-muted transition-colors hover:border-gold-500 hover:text-forest-950"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="max-w-2xl">
            <p className="type-lead text-forest-900">{guide.excerpt}</p>
            {guide.sections.map((section) => (
              <section key={section.id} id={section.id} className="mt-12 scroll-mt-28">
                <h2 className="type-h3 text-forest-950">{section.heading}</h2>
                <div className="mt-4 space-y-4 text-[1.0625rem] leading-[1.75] text-forest-900">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            {destinations.length > 0 ? (
              <div className="mt-16 border-t border-forest-900/10 pt-8">
                <h2 className="font-display text-2xl text-forest-950">Related destinations</h2>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {destinations.map((d) => (
                    <li key={d.slug}>
                      <Link
                        href={`/destinations/${d.slug}`}
                        className="inline-flex h-11 items-center rounded-full border border-forest-900/20 px-5 text-[0.9375rem] font-medium text-forest-900 transition-colors hover:bg-forest-900 hover:text-ivory"
                      >
                        {d.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>
        </div>
      </section>

      <section className="section-pad bg-ivory-deep">
        <div className="container-page">
          <h2 className="type-h2 text-forest-950">Related articles</h2>
          <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <ArticleCard guide={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
