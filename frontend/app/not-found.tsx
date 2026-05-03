import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-xs uppercase tracking-[0.16em] text-slate/70">404</p>
      <h1 className="text-3xl font-semibold">Constituency not found</h1>
      <Link href="/" className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white">
        Return to dashboard
      </Link>
    </main>
  );
}
