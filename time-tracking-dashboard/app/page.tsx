import Dashboard from '@/app/dashboard/dashboard'

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0F1424]">
      <div className="flex w-3/4 max-lg:w-3/4 h-3/4 flex-col gap-4">
        <Dashboard/>
      </div>
    </main>
  );
}