import Image from "next/image";

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const disabled = !process.env.ADMIN_PASSWORD || !process.env.ADMIN_SESSION_SECRET;
  return (
    <div className="grid min-h-screen place-items-center px-4 py-20">
      <form action="/api/admin/login" method="post" className="w-full max-w-sm rounded-[2rem] bg-white p-8 shadow-xl">
        <Image src="/branding/logo-mark-dark.png" alt="One West Kitchen" width={780} height={710} className="mx-auto h-20 w-auto" />
        <h1 className="display mt-6 text-center text-4xl">Restaurant dashboard</h1>
        {disabled ? (
          <p className="mt-6 rounded-xl bg-gold/30 p-4 text-sm">
            The dashboard is turned off. Set <code>ADMIN_PASSWORD</code> and <code>ADMIN_SESSION_SECRET</code> in your Vercel environment variables to enable it.
          </p>
        ) : (
          <>
            <label className="mt-6 block text-sm font-bold" htmlFor="password">
              Password
            </label>
            <input id="password" name="password" type="password" required autoComplete="current-password" className="mt-2 w-full rounded-xl border border-char/15 px-4 py-3 focus:border-flame focus:outline-none" />
            {error === "invalid" && <p className="mt-3 text-sm font-semibold text-burnt">That password didn&apos;t work.</p>}
            <button type="submit" className="btn btn-dark mt-6 w-full">
              Sign in
            </button>
          </>
        )}
      </form>
    </div>
  );
}
