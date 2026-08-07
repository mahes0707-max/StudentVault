import WelcomeCard from "../components/dashboard/WelcomeCard";
import StatsCards from "../components/dashboard/StatsCards";
import QuickActions from "../components/dashboard/QuickActions";
import RecentFilesTable from "../components/dashboard/RecentFilesTable";
import RecentActivity from "../components/dashboard/RecentActivity";
import StorageAnalytics from "../components/dashboard/StorageAnalytics";

export default function Dashboard() {
  return (
    <div className="space-y-6">

      <WelcomeCard />

      <StatsCards />

      <QuickActions />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 min-w-0">
          <RecentFilesTable />
        </div>

        <div className="min-w-0">
          <StorageAnalytics />
        </div>
      </div>

      <RecentActivity />

    </div>
  );
}