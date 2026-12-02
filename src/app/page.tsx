import Hero from "@/components/Hero";
import LibraryLoading from "@/components/LibraryLoading";
import LibrarySection from "@/components/LibrarySection";
import { Suspense } from "react";

export default function Home() {
  return (
    <>
      <Hero></Hero>
      <Suspense fallback={<LibraryLoading></LibraryLoading>}>
        <LibrarySection></LibrarySection>
      </Suspense>
    </>
  );
}