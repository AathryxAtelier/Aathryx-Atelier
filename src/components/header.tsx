"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Mark, WhatsAppIcon, Wordmark } from "@/components/logo";
import { categories, site, whatsappLink } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDivElement>(null);

  return (
    <>
      <a
        href="#content"
        className="fixed top-3 left-3 z-40 -translate-y-24 rounded-full bg-bone px-5 py-3 text-sm font-medium text-ink focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 text-sm before:absolute before:inset-0 before:-z-1 before:h-[160%] before:bg-linear-to-b before:from-ink/75 before:to-transparent *:pointer-events-auto md:px-10 md:py-7">
        <Link href="/" aria-label={`${site.name}, home`} className="text-white">
          <Mark className="h-8 w-auto md:h-9" />
        </Link>
        <nav aria-label="Main" className="hidden gap-9 text-white md:flex">
          {categories.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="group relative py-1"
            >
              {label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
            </Link>
          ))}
        </nav>
        <button
          type="button"
          popoverTarget="menu"
          className="-m-2 p-2 text-white md:hidden"
        >
          Menu
        </button>
      </header>

      <div
        ref={menu}
        id="menu"
        popover="auto"
        aria-label="Menu"
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-bone open:flex open:animate-fade open:flex-col open:justify-between open:p-5 open:pt-24 open:pb-24"
      >
        <button
          type="button"
          popoverTarget="menu"
          popoverTargetAction="hide"
          className="absolute top-3 right-3 p-4 text-sm"
        >
          Close
        </button>
        <nav aria-label="Pages" className="flex flex-col gap-3">
          {[{ label: "Home", href: "/" }, ...categories].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={() => menu.current?.hidePopover()}
              className="headline py-1 text-[11vw]"
            >
              {label}
            </Link>
          ))}
        </nav>
        <Wordmark className="w-full" />
      </div>

      <aside aria-label="Contact">
        <a
          href={whatsappLink("Hi Aathryx Atelier! ")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="fixed right-5 bottom-5 z-30 grid size-14 place-items-center rounded-full bg-bone text-ink shadow-[0_0_60px_10px_color-mix(in_srgb,var(--light)_35%,transparent)] transition-[scale,background-color] duration-500 ease-out-expo hover:scale-110 hover:bg-(--light) md:right-10 md:bottom-8 md:size-16"
        >
          <WhatsAppIcon className="size-7 md:size-8" />
        </a>
      </aside>
    </>
  );
}
