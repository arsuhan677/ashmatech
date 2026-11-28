import HomeTemplate from "@/components/main/home/Home";

// ISR: Serve cached page for 60s, rebuild in background on next request.
export const revalidate = 60;

export default function Home() {
  return <HomeTemplate />;
}
