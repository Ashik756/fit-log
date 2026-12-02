import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center px-5 py-24 text-center md:py-36">
      <p className="font-display text-8xl font-bold text-accent md:text-9xl">
        404
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold uppercase md:text-4xl">
        Page not found
      </h1>
      <p className="mt-2 text-white/50">
        That lift isn&apos;t in the library. Let&apos;s get you back on track.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-accent px-8 py-4 font-semibold text-black transition hover:brightness-110"
      >
        Back to workouts
      </Link>
    </section>
  );
}