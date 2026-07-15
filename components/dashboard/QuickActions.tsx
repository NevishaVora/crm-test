import WelcomeCard from "@/components/dashboard/WelcomeCard";
import StatsCard from "@/components/dashboard/StatsCard";
import DashboardGrid from "@/components/dashboard/DashboardGrid";

import { stats } from "@/data/dashboard";

export default function DashboardPage() {
  return (
    <div className="space-y-5 sm:space-y-6 lg:space-y-8">
      <WelcomeCard />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4 xl:gap-6">
        {stats.map((item) => (
          <StatsCard
            key={item.title}
            title={item.title}
            value={item.value}
            change={item.change}
            positive={item.positive}
            icon={item.icon}
          />
        ))}
      </div>

      <DashboardGrid />
    </div>
  );
}