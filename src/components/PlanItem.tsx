"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Clock, Flame, Star, X } from "lucide-react";
import { usePlan } from "@/context/PlanContext";
import { PlanWorkout, Workout } from "@/types";

type Props = {
  workout: Workout | PlanWorkout;
  type: "plan" | "saved";
};

export default function PlanItem({ workout, type }: Props) {
  const { markAsDone, removeFromPlan, removeFromSaved } = usePlan();
  const isDone = "isDone" in workout && workout.isDone;

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-line bg-card p-4 sm:flex-row sm:items-center sm:p-5">
      <div className="flex items-center gap-4 sm:flex-1">
        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-36">
          <Image
            src={workout.image}
            alt={workout.name}
            fill
            sizes="144px"
            className="object-cover"
          />
        </div>

        <div className="min-w-0">
          <h3
            className={`font-display text-2xl font-semibold uppercase ${
              isDone ? "text-white/40 line-through" : ""
            }`}
          >
            {workout.name}
          </h3>
          <p className="text-sm text-white/50">{workout.equipment}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/70">
            <span className="flex items-center gap-1.5">
              <Clock className="size-4 text-accent" /> {workout.duration} min
            </span>
            <span className="flex items-center gap-1.5">
              <Flame className="size-4 text-accent" /> {workout.caloriesBurned} kcal
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="size-4 text-accent" /> {workout.rating}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href={`/workout/${workout.id}`}
          className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition hover:border-accent/50"
        >
          View Details
        </Link>

        {type === "plan" &&
          (isDone ? (
            <span className="flex items-center gap-1.5 rounded-full border border-accent/40 px-5 py-2.5 text-sm font-semibold text-accent">
              <Check className="size-4" /> Done
            </span>
          ) : (
            <button
              onClick={() => markAsDone(workout.id)}
              className="flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-110"
            >
              <Check className="size-4" /> Mark as Done
            </button>
          ))}

        <button
          onClick={() =>
            type === "plan"
              ? removeFromPlan(workout.id)
              : removeFromSaved(workout.id)
          }
          aria-label={`Remove ${workout.name}`}
          className="grid size-10 place-items-center rounded-full text-white/50 transition hover:text-white"
        >
          <X className="size-5" />
        </button>
      </div>
    </div>
  );
}