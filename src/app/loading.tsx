export default function Loading() {
  return (
    <div className="animate-pulse" aria-label="Loading">
      <div className="h-7 w-48 rounded-md bg-muted" />
      <div className="mt-2 h-4 w-72 rounded-md bg-muted" />
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-[176px] rounded-xl border bg-muted/40" />
        ))}
      </div>
    </div>
  );
}
