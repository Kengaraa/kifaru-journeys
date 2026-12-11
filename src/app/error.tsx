"use client";

import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="section-pad">
      <div className="container-page max-w-2xl text-center">
        <p className="text-sm font-medium text-gold-600">Something went wrong</p>
        <h1 className="type-h2 mt-3 text-forest-950">This page did not load properly</h1>
        <p className="mt-4 text-muted">
          Please try again. If it keeps happening, head back to the homepage or contact us and we
          will sort it out.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={reset} className={buttonClasses("dark")}>
            Try again
          </button>
          <Link href="/" className={buttonClasses("outline-dark")}>
            Back to homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
