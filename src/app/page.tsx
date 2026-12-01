import { getAllWorkouts } from "@/utils/api";

export default async function Home() {
  const data = await getAllWorkouts();
  console.log(data.length); // terminal-এ 12 আসা উচিত
  return <div>test</div>;
}