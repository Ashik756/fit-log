import Link from "next/link";
import { Dumbbell } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Dumbbell className="size-5 text-accent" />
          <span className="font-display text-lg font-semibold tracking-wider">
            FITLOG
          </span>
        </Link>

        <p className="text-sm text-white/50">
          © 2026 FitLog — Workout Library. Train hard, log honest.
        </p>
      </div>
    </footer>
  );
}