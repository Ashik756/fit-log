"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Dumbbell, Menu, X } from "lucide-react";
import { usePlan } from "@/context/PlanContext";

const links = [
  { href: "/", label: "Workouts" },
  { href: "/my-plan", label: "My Plan" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { plan, saved } = usePlan();
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-6">
        {/* Logo */}
        <Link href="/" onClick={closeMenu} className="flex items-center gap-2">
          <Dumbbell className="size-6 text-accent" />
          <span className="font-display text-xl font-semibold tracking-wider">
            FITLOG
          </span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                pathname === link.href
                  ? "bg-accent/10 text-accent"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop counters */}
        <div className="hidden items-center gap-6 text-sm md:flex">
          <Link
            href="/my-plan"
            className="flex items-center gap-2 transition hover:text-accent"
          >
            Plan
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-accent px-1.5 text-xs font-bold text-black">
              {plan.length}
            </span>
          </Link>
          <Link
            href="/my-plan"
            className="flex items-center gap-2 text-white/60 transition hover:text-white"
          >
            Saved
            <span className="grid h-6 min-w-6 place-items-center rounded-full border border-line px-1.5 text-xs font-bold text-white">
              {saved.length}
            </span>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center rounded-full border border-line text-accent md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-x-0 top-16 bottom-0 flex flex-col bg-card px-5 py-6 md:hidden">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-white/40">
            EXPLORE
          </p>

          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`flex items-center justify-between px-4 py-4 font-display text-3xl uppercase ${
                  active
                    ? "rounded-xl bg-accent/10 text-white"
                    : "border-b border-line text-white/80"
                }`}
              >
                {link.label}
                {active && <ArrowUpRight className="size-5 text-accent" />}
              </Link>
            );
          })}

          <div className="mt-auto space-y-3">
            <Link
              href="/my-plan"
              onClick={closeMenu}
              className="flex items-center justify-between rounded-xl bg-bg px-4 py-4"
            >
              <span className="text-white/80">Plan</span>
              <span className="grid size-8 place-items-center rounded-full bg-accent text-sm font-bold text-black">
                {plan.length}
              </span>
            </Link>
            <Link
              href="/my-plan"
              onClick={closeMenu}
              className="flex items-center justify-between rounded-xl bg-bg px-4 py-4"
            >
              <span className="text-white/60">Saved</span>
              <span className="grid size-8 place-items-center rounded-full border border-line text-sm font-bold">
                {saved.length}
              </span>
            </Link>
            <p className="pt-2 text-xs tracking-widest text-white/40">
              TRAIN HARD. LOG HONEST.
            </p>
          </div>
        </div>
      )}
    </header>
  );
}