import DestinationCard from "@/src/components/DestinationCard";
import Hero from "@/src/components/Hero";
import WhyTripmate from "@/src/components/WhyTripMate";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans bg-[#FFFFFF]">
      <Hero/>
        <DestinationCard/>
        <WhyTripmate/>
    </div>
  );
}
