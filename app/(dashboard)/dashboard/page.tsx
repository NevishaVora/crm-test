import WelcomeCard from "@/components/dashboard/WelcomeCard";
import StatsCard from "@/components/dashboard/StatsCard";
import DashboardGrid from "@/components/dashboard/DashboardGrid";

import { stats } from "@/data/dashboard";

export default function DashboardPage() {
  return (
    <div className="space-y-8 p-8">

      <WelcomeCard />

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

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