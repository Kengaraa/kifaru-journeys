export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="min-h-[70vh] bg-forest-950">
      <span className="sr-only">Loading</span>
      <div className="container-page pt-44">
        <div className="h-4 w-40 animate-pulse rounded-full bg-ivory/10" />
        <div className="mt-8 h-16 max-w-2xl animate-pulse rounded-field bg-ivory/10" />
        <div className="mt-6 h-5 max-w-xl animate-pulse rounded-full bg-ivory/10" />
      </div>
    </div>
  );
}
