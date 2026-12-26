import type { Metadata } from "next";
import { preload } from "react-dom";
import { Brief } from "@/components/brief";
import { Footer } from "@/components/footer";
import { Behind } from "@/components/home/behind";
import { Campaigns } from "@/components/home/campaigns";
import { Hero } from "@/components/home/hero";
import { LightsOut } from "@/components/home/lights-out";
import { Rooms } from "@/components/home/rooms";
import { SkipAd } from "@/components/home/skip-ad";
import { SmoothScroll } from "@/components/smooth-scroll";
import { site, siteUrl } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Tells search engines who the agency is and how to reach it. */
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description: site.description,
  url: siteUrl,
  logo: `${siteUrl}/apple-icon.png`,
  email: site.email,
  telephone: site.phone,
  sameAs: [site.instagram],
};

export default function HomePage() {
  // The first thing the hero shows, and it sits too deep in an SVG to be found early.
  preload("/reel/reel.jpg", { as: "image", fetchPriority: "high" });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
      />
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
