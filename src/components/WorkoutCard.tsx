import Image from "next/image";
import Link from "next/link";
import { Clock, Flame, Star } from "lucide-react";
import { Workout } from "@/types";

export default function WorkoutCard({ workout }: { workout: Workout }) {
  return (
    <Link
      href={`/workout/${workout.id}`}
      className="group block overflow-hidden rounded-2xl border border-line bg-card transition hover:border-accent/50"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={workout.image}
          alt={workout.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-5">
        <div className="flex flex-wrap gap-2">
          {workout.muscleGroups.map((group) => (
            <span
              key={group}
              className="rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase text-black"
            >
              {group}
            </span>
          ))}
        </div>

        <h3 className="mt-4 font-display text-2xl font-semibold uppercase">
          {workout.name}
        </h3>
        <p className="mt-1 text-sm text-white/50">{workout.equipment}</p>

        <div className="mt-4 flex items-center gap-5 border-t border-line pt-4 text-sm text-white/60">
          <span className="flex items-center gap-1.5">
            <Clock className="size-4" /> {workout.duration} min
          </span>
          <span className="flex items-center gap-1.5">
            <Flame className="size-4" /> {workout.caloriesBurned} kcal
          </span>
          <span className="flex items-center gap-1.5">
            <Star className="size-4" /> {workout.rating}
          </span>
        </div>
      </div>
    </Link>
  );
}