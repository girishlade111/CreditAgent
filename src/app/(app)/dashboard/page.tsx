import AiSearch from '@/components/dashboard/ai-search';
import UsageHistory from '@/components/dashboard/usage-history';
import CurrentPlan from '@/components/dashboard/current-plan';

export default function DashboardPage() {
  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        <div className="sm:col-span-4" id="search">
            <AiSearch />
        </div>
        <div className="lg:col-span-2 xl:col-span-3" id="history">
            <UsageHistory />
        </div>
        <div className="lg:col-span-2 xl:col-span-1" id="plan">
            <CurrentPlan />
        </div>
      </div>
    </div>
  );
}
