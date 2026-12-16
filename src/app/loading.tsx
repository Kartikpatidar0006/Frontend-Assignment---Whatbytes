export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <span className="sr-only">Loading page content</span>
      <div className="h-9 w-56 animate-pulse rounded bg-gray-200" />
      <div className="mt-6 grid gap-6 lg:grid-cols-[260px_1fr]">
        <div className="h-80 animate-pulse rounded-2xl bg-gray-200" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              aria-hidden="true"
              className="aspect-square animate-pulse rounded-xl bg-gray-200"
              key={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
