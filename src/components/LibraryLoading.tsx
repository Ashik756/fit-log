export default function LibraryLoading() {
  return (
    <section
      id="library"
      className="mx-auto flex max-w-7xl scroll-mt-20 flex-col items-center px-5 py-24 md:px-6"
    >
      <div className="size-12 animate-spin rounded-full border-4 border-line border-t-accent" />
      <p className="mt-4 text-white/50">Loading workouts…</p>
    </section>
  );
}