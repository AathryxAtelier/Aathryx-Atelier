import { Brief } from "@/components/brief";
import { Footer } from "@/components/footer";
import { Behind } from "@/components/home/behind";
import { Campaigns } from "@/components/home/campaigns";
import { Hero } from "@/components/home/hero";
import { LightsOut } from "@/components/home/lights-out";
import { Rooms } from "@/components/home/rooms";
import { SkipAd } from "@/components/home/skip-ad";
import { SmoothScroll } from "@/components/smooth-scroll";

export default function HomePage() {
  return (
    <>
      <SmoothScroll />
      <main>
        <Hero />
        <SkipAd />
        <Campaigns />
        <LightsOut />
        <Rooms />
        <Behind />
        <Brief />
      </main>
      <Footer />
    </>
  );
}
