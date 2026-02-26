import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-100 mb-6">Dashboard</h1>
        <p className="text-slate-400 mb-6">
          <Link href="/dashboard" className="text-sky-400 hover:text-sky-300 underline">
            Go to Dashboard →
          </Link>
        </p>
      </div>
    </main>
  );
}
