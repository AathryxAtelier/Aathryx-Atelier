import { faq } from "@/data/faq";
import { films, filmSrc } from "@/data/films";
import { categories, site } from "@/data/site";
import { absolute } from "@/lib/seo";

/** The whole site as plain text, for AI assistants that look for it. */
export function GET() {
  const text = `# ${site.name}

> ${site.description}

${site.about.join(" ")}

- Services: ${site.services.join(", ")}
- WhatsApp and phone: ${site.phone}
- Email: ${site.email}
- Instagram: ${site.instagram}
- Founder: ${site.founder}
- Photographer: ${site.photographer.name}

## Work

${categories.map(({ label, href, description }) => `- [${label}](${absolute(href)}): ${description}`).join("\n")}

## Films

${films.map((film) => `- [${film.title}](${absolute(filmSrc(film))}): ${film.kind}. ${film.description}`).join("\n")}

## Questions and answers

${faq.map(({ question, answer }) => `### ${question}\n\n${answer}`).join("\n\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
