/** A whole page with one thing to say, for when there is no page to show. */
export function Notice({
  title,
  line,
  children,
}: {
  title: string;
  line: string;
  /** Ways out. */
  children: React.ReactNode;
}) {
  return (
    <main className="grid min-h-svh place-content-center justify-items-center bg-[radial-gradient(ellipse_60%_45%_at_50%_45%,color-mix(in_srgb,var(--light)_18%,transparent),transparent)] px-5 py-32 text-center">
      <h1 className="headline max-w-[14ch] text-[clamp(min(2.375rem,11.5vw),min(8vw,17svh),8.75rem)] motion-safe:animate-widen">{title}</h1>
      <p className="mt-7 max-w-[40ch] text-muted md:text-lg">{line}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4 text-sm font-medium *:rounded-full *:px-6 *:py-3.5 *:transition-colors">
        {children}
      </div>
    </main>
  );
}
