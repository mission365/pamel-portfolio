import { AdminDashboard } from '@/components/AdminDashboard';
import { getPortfolioContent } from '@/lib/content';

export default async function AdminDashboardPage() {
  const records = await getPortfolioContent();

  return (
    <main className="min-h-screen bg-[#081849] p-6 text-white">
      <AdminDashboard initialData={Array.isArray(records) ? records : []} />
    </main>
  );
}