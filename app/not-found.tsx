import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[80svh] place-items-center pt-32 text-center">
      <div>
        <p className="display text-[30vw] leading-none text-flame md:text-[16rem]">404</p>
        <h1 className="display text-5xl">This plate&apos;s empty.</h1>
        <p className="mt-4 text-offwhite/70">The page you&apos;re looking for isn&apos;t on the menu.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn btn-flame">Back home</Link>
          <Link href="/menu" className="btn btn-ghost text-offwhite">See the menu</Link>
        </div>
      </div>
    </section>
  );
}
