import Image from "next/image";

export default function PageHero({ eyebrow, title, accent, sub, image }: { eyebrow: string; title: string; accent?: string; sub?: string; image?: string }) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-44 md:pb-24 md:pt-56">
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-40" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-char/40 via-char/70 to-char" />
        </>
      )}
      {!image && <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_10%,rgba(198,77,29,0.45),transparent_50%)]" />}
      <div className="container-x">
        <p className="eyebrow text-flame">{eyebrow}</p>
        <h1 className="display mt-5 text-7xl sm:text-8xl lg:text-[10rem]">
          {title}
          {accent && <span className="block text-flame">{accent}</span>}
        </h1>
        {sub && <p className="mt-6 max-w-2xl text-lg text-offwhite/70">{sub}</p>}
      </div>
    </section>
  );
}
