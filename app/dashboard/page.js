import TodayCard from '@/components/TodayCard';

export default function DashboardPage() {
  return (
    <main className="min-h-screen p-4 md:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <header>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-100">
            Dashboard
          </h1>
          <p className="text-slate-400 mt-1">
            Your health at a glance
          </p>
        </header>

        <TodayCard />
      </div>
    </main>
  );
}
