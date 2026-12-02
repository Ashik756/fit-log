import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getWorkoutById } from "@/utils/api";
import { Workout } from "@/types";
import WorkoutActions from "@/components/WorkoutActions";

type Props = { params: Promise<{ id: string }> };

async function WorkoutDetails({ params }: Props) {
  const { id } = await params;

  let workout: Workout;
  try {
    workout = await getWorkoutById(id);
  } catch {
    notFound();
  }

  const stats = [
    { label: "Equipment", value: workout.equipment },
    { label: "Difficulty", value: workout.difficulty },
    { label: "Sets", value: workout.sets },
    { label: "Reps", value: workout.reps },
    { label: "Duration", value: `${workout.duration} min` },
    { label: "Calories", value: `${workout.caloriesBurned} kcal` },
    { label: "Rating", value: workout.rating },
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-line">
        <Image
          src={workout.image}
          alt={workout.name}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div>
        <h1 className="font-display text-5xl font-bold uppercase md:text-6xl">
          {workout.name}
        </h1>
        <p className="mt-4 text-lg text-white/60">{workout.description}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          {workout.muscleGroups.map((group) => (
            <span
              key={group}
              className="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-black"
            >
              {group}
            </span>
          ))}
        </div>

        <dl className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-between px-6 py-4"
            >
              <dt className="text-sm font-semibold uppercase tracking-wider text-white/50">
                {stat.label}
              </dt>
              <dd className="font-medium">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-10 text-xl font-bold uppercase tracking-wide">
          Instructions
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-white/80 marker:text-white/40">
          {workout.instructions.map((step, index) => (
            <li key={index} className="pl-2">
              {step}
            </li>
          ))}
        </ol>

        <WorkoutActions workout={workout} />
      </div>
    </div>
  );
}

export default function WorkoutPage({ params }: Props) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-10 md:px-6 md:py-16">
      <Suspense fallback={<p className="text-white/50">Loading workout...</p>}>
        <WorkoutDetails params={params} />
      </Suspense>
    </section>
  );
}