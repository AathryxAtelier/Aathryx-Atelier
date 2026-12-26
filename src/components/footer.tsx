import Link from "next/link";
import { Wordmark } from "@/components/logo";
import { categories, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="gutter pt-16 pb-24 md:pb-10">
      <Wordmark className="w-full" />
      <div className="mt-10 flex flex-col gap-6 text-sm text-muted md:mt-14 lg:flex-row lg:items-end lg:justify-between lg:pr-24">
        <p>
          © {site.name}
        </p>
        <ul className="flex flex-wrap gap-x-7 text-bone">
          <li>
            <a href={`mailto:${site.email}`} className="inline-block py-1.5 transition-colors pointer-coarse:py-3 hover:text-(--light)">
              {site.email}
            </a>
          </li>
          <li>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1.5 transition-colors pointer-coarse:py-3 hover:text-(--light)"
            >
              Instagram
            </a>
          </li>
        </ul>
        <ul className="flex flex-wrap gap-x-7">
          {categories.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className="inline-block py-1.5 transition-colors pointer-coarse:py-3 hover:text-bone">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
