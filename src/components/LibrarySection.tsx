import { getAllWorkouts } from "@/utils/api";
import WorkoutCard from "./WorkoutCard";

export default async function LibrarySection() {
  const workouts = await getAllWorkouts();

  return (
    <section
      id="library"
      className="mx-auto max-w-7xl scroll-mt-20 px-5 py-14 md:px-6 md:py-20"
    >
      <h2 className="font-display text-4xl font-bold uppercase">
        The Library
      </h2>
      <p className="mt-1 text-white/50">
        Twelve lifts covering every major muscle group.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {workouts.map((workout) => (
          <WorkoutCard key={workout.id} workout={workout} />
        ))}
      </div>
    </section>
  );
}