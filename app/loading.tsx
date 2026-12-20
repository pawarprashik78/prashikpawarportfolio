export default function Loading() {
  return (
    <div
      className="flex min-h-[70vh] items-center justify-center bg-cream px-4 pt-24"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-teal/25 border-t-teal" />
        <p className="font-hand text-3xl font-bold text-teal-deep">
          Loading something cool...
        </p>
      </div>
    </div>
  );
}
