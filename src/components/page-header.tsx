export function PageHeader({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <header className="gutter pt-[24vh] pb-[9vh] short:pt-24">
      <h1 className="headline type-page motion-safe:animate-widen motion-safe:[animation-delay:0.35s]">
        {title}
      </h1>
      <p className="mt-7 max-w-[40ch] text-muted motion-safe:animate-rise motion-safe:[animation-delay:0.6s] md:text-lg">
        {children}
      </p>
    </header>
  );
}
