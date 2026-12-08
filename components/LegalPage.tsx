export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <section className="container-x max-w-3xl pb-32 pt-44">
      <p className="eyebrow text-flame">Last updated {updated}</p>
      <h1 className="display mt-4 text-6xl md:text-8xl">{title}</h1>
      <div className="mt-10 space-y-6 text-lg leading-relaxed text-offwhite/75 [&_h2]:display [&_h2]:mt-12 [&_h2]:text-4xl [&_h2]:text-offwhite [&_a]:text-gold [&_a]:underline">
        {children}
      </div>
    </section>
  );
}
