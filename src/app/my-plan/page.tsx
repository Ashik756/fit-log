"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { usePlan } from "@/context/PlanContext";
import PlanItem from "@/components/PlanItem";
import { Workout } from "@/types";

type Tab = "plan" | "saved";
type SortKey = "duration" | "caloriesBurned" | "rating";

const tabs: { value: Tab; label: string }[] = [
  { value: "plan", label: "Today's Plan" },
  { value: "saved", label: "Saved" },
];

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "duration", label: "Duration" },
  { value: "caloriesBurned", label: "Calories" },
  { value: "rating", label: "Rating" },
];

// সব sort-ই ছোট থেকে বড়
function sortWorkouts(items: Workout[], key: SortKey): Workout[] {
  return [...items].sort((a, b) => a[key] - b[key]);
}

export default function MyPlanPage() {
  const { plan, saved } = usePlan();
  const [tab, setTab] = useState<Tab>("plan");
  const [sortBy, setSortBy] = useState<SortKey>("duration");

  const source: Workout[] = tab === "plan" ? plan : saved;
  const items = sortWorkouts(source, sortBy);

  const stats = [
    { label: "Exercises", value: source.length, accent: true },
    {
      label: "Minutes",
      value: source.reduce((total, w) => total + w.duration, 0),
      accent: false,
    },
    {
      label: "Calories",
      value: source.reduce((total, w) => total + w.caloriesBurned, 0),
      accent: false,
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 md:px-6 md:py-16">
      <h1 className="font-display text-5xl font-bold uppercase">My Plan</h1>
      <p className="mt-2 text-lg text-white/50">
        Cap of five lifts for today. Finish them, then load more.
      </p>

      {/* Metrics */}
      <div className="mt-8 grid grid-cols-3 rounded-3xl border border-line bg-card p-6 md:p-10">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={
              index === 0
                ? "pr-3 md:pr-8"
                : "border-l border-line pl-3 md:pl-8"
            }
          >
            <p className="text-sm text-white/50 md:text-base">{stat.label}</p>
            <p
              className={`mt-2 font-display text-4xl font-bold md:text-6xl ${
                stat.accent ? "text-accent" : ""
              }`}
            >
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Tabs + sort */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex rounded-2xl border border-line bg-card p-1.5">
          {tabs.map((item) => (
            <button
              key={item.value}
              onClick={() => setTab(item.value)}
              className={`rounded-xl px-6 py-2.5 text-sm font-medium transition ${
                tab === item.value
                  ? "bg-white/10 font-semibold text-white"
                  : "text-white/50 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-3 text-sm text-white/50">
          Sort By
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="appearance-none rounded-xl border border-line bg-card py-2.5 pl-4 pr-10 text-white outline-none focus:border-accent/50"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value} className="bg-bg">
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2" />
          </div>
        </label>
      </div>

      {/* List or empty state */}
      {items.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-line px-6 py-20 text-center md:py-28">
          <h2 className="font-display text-3xl font-bold uppercase">
            Nothing here yet
          </h2>
          <p className="mt-2 text-white/50">
            Browse the library and add a lift to get today moving.
          </p>
          <Link
            href="/"
            className="mt-8 rounded-full bg-accent px-8 py-4 font-semibold text-black transition hover:brightness-110"
          >
            Go to workouts
          </Link>
        </div>
      ) : (
        <ul className="mt-6 space-y-4">
          {items.map((workout) => (
            <li key={workout.id}>
              <PlanItem workout={workout} type={tab} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}