import Link from "next/link";
import { Wordmark } from "@/components/logo";
import { categories, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="px-5 pt-16 pb-24 md:px-10 md:pb-10">
      <Wordmark className="w-full" />
      <div className="mt-10 flex flex-col gap-6 text-sm text-muted md:mt-14 md:flex-row md:items-end md:justify-between md:pr-24">
        <p>
          © {site.year} {site.name}
        </p>
        <ul className="flex flex-wrap gap-x-7 text-bone">
          <li>
            <a href={`mailto:${site.email}`} className="inline-block py-1.5 transition-colors hover:text-(--light)">
              {site.email}
            </a>
          </li>
          <li>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1.5 transition-colors hover:text-(--light)"
            >
              Instagram
            </a>
          </li>
        </ul>
        <ul className="flex flex-wrap gap-x-7">
          {categories.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className="inline-block py-1.5 transition-colors hover:text-bone">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
