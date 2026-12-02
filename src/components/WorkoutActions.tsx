"use client";

import { Bookmark, CalendarPlus } from "lucide-react";
import { usePlan } from "@/context/PlanContext";
import { Workout } from "@/types";

export default function WorkoutActions({ workout }: { workout: Workout }) {
  const { addToPlan, addToSaved } = usePlan();

  return (
    <div className="mt-8 flex flex-wrap gap-4">
      <button
        onClick={() => addToPlan(workout)}
        className="flex items-center gap-2 rounded-xl bg-accent px-6 py-4 font-semibold text-black transition hover:brightness-110"
      >
        <CalendarPlus className="size-5" />
        Add to today&apos;s plan
      </button>

      <button
        onClick={() => addToSaved(workout)}
        className="flex items-center gap-2 rounded-xl border border-line px-6 py-4 font-semibold transition hover:border-accent/50"
      >
        <Bookmark className="size-5" />
        Save for later
      </button>
    </div>
  );
}