import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-dark-bg flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-semibold text-white mb-8">음악 기록</h1>
      <nav className="flex flex-col gap-4 w-full max-w-xs">
        <Link
          href="/search"
          className="block w-full py-4 px-6 rounded-xl bg-dark-card border border-dark-border text-center text-white hover:border-dark-muted transition"
        >
          음악 검색
        </Link>
        <Link
          href="/calendar"
          className="block w-full py-4 px-6 rounded-xl bg-dark-card border border-dark-border text-center text-white hover:border-dark-muted transition"
        >
          월간 캘린더
        </Link>
      </nav>
    </main>
  );
}
