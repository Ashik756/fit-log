import { ArrowDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="mx-auto max-w-7xl px-5 pt-10 md:px-6 md:pt-16">
            <div className="relative overflow-hidden md:rounded-3xl md:border md:border-line md:bg-card md:px-14 md:py-20">
                <div className="relative z-10 max-w-2xl">
                    <p className="text-xs font-semibold tracking-[0.2em] text-accent">
                        WORKOUT LIBRARY
                    </p>

                    <h1 className="mt-4 font-display text-5xl font-bold uppercase leading-[1.05] md:text-7xl">
                        <span className="block md:inline">Train with intent.</span>{" "}
                        <span className="block md:inline">Log every set.</span>
                    </h1>

                    <p className="mt-6 max-w-md text-base leading-relaxed text-white/60 md:text-lg">
                        <span className="md:hidden">
                            Pick a lift, lock it into today&apos;s plan, and watch the
                            week&apos;s work add up.
                        </span>
                        <span className="hidden md:inline">
                            FitLog is a dark, no-nonsense gym companion: pick a lift, lock it
                            into today&apos;s plan, and watch the week&apos;s work add up.
                        </span>
                    </p>

                    <Link
                        href="#library"
                        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-7 py-4 text-sm font-bold tracking-wide text-black transition hover:brightness-110"
                    >
                        BROWSE WORKOUTS
                        <ArrowDown className="size-4" />
                    </Link>
                </div>

                <Image
                    src="/hero.png"
                    alt="Muscle anatomy figure training on a gym machine"
                    width={480}
                    height={560}
                    priority
                    className="pointer-events-none mx-auto mt-10 h-72 w-auto object-contain sm:h-80 lg:absolute lg:right-16 lg:top-1/2 lg:mx-0 lg:mt-0 lg:h-[85%] lg:-translate-y-1/2"
                />
            </div>
        </section>
    );
}