import Image from "next/image";
import { portraits } from "@/data/photos";
import { site } from "@/data/site";

/** Mirrors the section after it, so the two portraits face each other. */
export function About() {
  const [lead, rest] = site.about;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="grid items-end gap-12 gutter py-[14vh] md:grid-cols-[7fr_5fr] md:gap-[7vw]"
    >
      <div className="md:pb-6">
        <h2 id="about-title" className="text-lg text-muted md:text-2xl">
          About us
        </h2>
        <p className="headline lit mt-6 text-[clamp(min(1.75rem,8.6vw),min(3.3vw,9svh),4.75rem)] leading-[1.04]">
          {lead}
        </p>
        <p className="mt-9 max-w-[50ch] text-lg leading-relaxed text-bone/85 md:text-xl">{rest}</p>
      </div>
      <figure className="reveal">
        <div className="relative aspect-4/5 overflow-hidden">
          <Image
            src={portraits.founder}
            alt={`${site.founder}, eyes closed and smiling, under street lights at night`}
            fill
            sizes="(min-width: 768px) 40vw, 92vw"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-4 text-sm text-muted">
          <span className="block text-lg text-bone">{site.founder}</span>
          Founder, {site.name}
        </figcaption>
      </figure>
    </section>
  );
}
