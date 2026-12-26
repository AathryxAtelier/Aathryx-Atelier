import Image from "next/image";
import { portraits } from "@/data/photos";
import { site } from "@/data/site";

export function Behind() {
  const { name, links } = site.photographer;

  return (
    <section aria-labelledby="behind-title" className="grid items-end gap-12 gutter py-[14vh] md:grid-cols-[5fr_7fr] md:gap-[7vw]">
      <div className="reveal relative aspect-4/5 overflow-hidden">
        <Image
          src={portraits.nippon}
          alt={`${name} in a varsity jacket, leaning against a mirrored wall lined with neon`}
          fill
          sizes="(min-width: 768px) 40vw, 92vw"
          className="object-cover"
        />
      </div>
      <div className="md:pb-6">
        <h2 id="behind-title" className="headline text-[clamp(min(2.125rem,10.6vw),min(5.4vw,13svh),5.9rem)]">
          Behind the lens, {name}.
        </h2>
        <blockquote className="mt-9 max-w-[46ch] text-lg leading-relaxed text-bone/85 md:text-xl">
          “I search for quiet moments in an otherwise loud world. My work
          revolves around stripping away the unnecessary until only the genuine
          essence of a scene is left.”
        </blockquote>
        <ul className="mt-9 flex flex-wrap gap-x-8 gap-y-2 text-sm">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-block border-b border-bone/30 py-1.5 pointer-coarse:py-3 transition-colors hover:border-(--light) hover:text-(--light)"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
