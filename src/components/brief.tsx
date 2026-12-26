"use client";

import { useId, useState } from "react";
import { WhatsAppIcon } from "@/components/logo";
import { clamp } from "@/lib/motion";
import { site, whatsappLink } from "@/data/site";

const WHAT = ["a commercial", "a launch film", "event coverage", "a photo campaign", "reels for social", "something new"];
const GOAL = ["notice us", "show up", "remember us", "buy", "talk about us"];
const WHEN = ["this week", "this month", "in a few months", "when it's right"];

/** The contact form is an ad: your name in lights, and a sentence to finish. */
export function Brief() {
  // Pages stay mounted after navigation, so a fixed id would repeat.
  const id = useId();
  const [name, setName] = useState("");
  const [what, setWhat] = useState(WHAT[0]);
  const [goal, setGoal] = useState(GOAL[0]);
  const [when, setWhen] = useState(WHEN[1]);

  // Long names set narrow, short ones set wide, so any name fills the sign.
  const length = Math.max(name.length, name ? 3 : 10);
  const advance = clamp(86 / (length * 17), 0.31, 1.12);
  const size = Math.min(17, 86 / (length * advance));
  const stretch = 50 + ((advance - 0.31) / 0.81) * 100;

  const message = `Hi Aathryx Atelier!${name.trim() ? ` I'm from ${name.trim()}.` : ""} We need ${what} so people ${goal}. Timing: ${when}.`;

  return (
    <section
      aria-labelledby={`${id}title`}
      className="relative overflow-hidden bg-[radial-gradient(ellipse_80%_60%_at_50%_30%,color-mix(in_srgb,var(--light)_16%,transparent),transparent)] py-[16vh]"
    >
      <h2 id={`${id}title`} className="gutter text-center text-lg md:text-2xl">
        <label htmlFor={`${id}brand`}>Put your name in lights.</label>
      </h2>

      <input
        id={`${id}brand`}
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Your brand"
        maxLength={28}
        autoComplete="organization"
        spellCheck={false}
        enterKeyHint="done"
        style={{ fontSize: `max(16px, ${size}vw)`, fontStretch: `${stretch}%` }}
        className="mt-6 block h-[24vw] w-full bg-transparent text-center font-display leading-none font-extrabold text-white uppercase caret-(--light) outline-none drop-shadow-[0_0_0.6vw_color-mix(in_srgb,var(--light)_75%,transparent)] drop-shadow-[0_0_3vw_color-mix(in_srgb,var(--light)_55%,transparent)] transition-[font-size,font-stretch] duration-500 ease-out-expo placeholder:text-white/25 md:h-[19vw]"
      />
      <div aria-hidden className="mx-auto h-px w-[86vw] bg-linear-to-r from-transparent via-(--light) to-transparent" />

      <p className="headline mx-auto mt-[9vh] max-w-[21ch] px-5 text-center text-[clamp(min(1.625rem,8vw),4.4vw,4.4rem)] leading-[1.22] md:max-w-[24ch]">
        We need <Choice label="What you need" value={what} options={WHAT} onChange={setWhat} />{" "}
        so people <Choice label="What people should do" value={goal} options={GOAL} onChange={setGoal} />,{" "}
        <Choice label="When" value={when} options={WHEN} onChange={setWhen} />.
      </p>

      <div className="mt-14 flex flex-col items-center gap-5 px-5">
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-full bg-bone px-[min(1.5rem,6vw)] py-4 text-[min(1rem,4.4vw)] font-semibold whitespace-nowrap sm:px-8 sm:py-5 sm:text-lg text-ink shadow-[0_0_110px_10px_color-mix(in_srgb,var(--light)_40%,transparent)] transition-[background-color,scale] duration-500 ease-out-expo hover:scale-105 hover:bg-(--light)"
        >
          <WhatsAppIcon className="size-7" />
          Send the brief on WhatsApp
        </a>
        <p className="text-sm text-muted">
          or call{" "}
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="py-3 text-bone underline underline-offset-4">
            {site.phone}
          </a>{" "}
          or{" "}
          <a href={`mailto:${site.email}`} className="py-3 text-bone underline underline-offset-4">
            email us
          </a>
        </p>
      </div>
    </section>
  );
}

function Choice({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    // The visible words size the box; the real select lies on top of them. Its
    // own text stays at 16px, or iOS zooms the page when it opens.
    <span className="relative inline-block border-b-2 border-(--light) text-(--light) has-focus-visible:outline-2 has-focus-visible:outline-offset-4">
      <span aria-hidden>
        {value}
        <span className="ml-[0.2em] inline-block align-middle text-[0.4em]">▼</span>
      </span>
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="absolute inset-0 size-full cursor-pointer text-base opacity-0"
      >
        {options.map((option) => (
          <option key={option} className="bg-ink font-sans text-base text-bone">
            {option}
          </option>
        ))}
      </select>
    </span>
  );
}
