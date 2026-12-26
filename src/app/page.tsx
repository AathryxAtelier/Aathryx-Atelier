import type { Metadata } from "next";
import { preload } from "react-dom";
import { Brief } from "@/components/brief";
import { Footer } from "@/components/footer";
import { About } from "@/components/home/about";
import { Behind } from "@/components/home/behind";
import { Campaigns } from "@/components/home/campaigns";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { LightsOut } from "@/components/home/lights-out";
import { Rooms } from "@/components/home/rooms";
import { SkipAd } from "@/components/home/skip-ad";
import { JsonLd } from "@/components/json-ld";
import { SmoothScroll } from "@/components/smooth-scroll";
import { homePage } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  // The first thing the hero shows, and it sits too deep in an SVG to be found early.
  preload("/reel/reel.jpg", { as: "image", fetchPriority: "high" });

  return (
    <>
      <JsonLd data={homePage()} />
      <SmoothScroll />
      <main>
        <Hero />
        <SkipAd />
        <Campaigns />
        <LightsOut />
        <Rooms />
        <About />
        <Behind />
        <Faq />
        <Brief />
      </main>
      <Footer />
    </>
  );
}
