import { StatCard } from "../stat-card";
import { Calendar, Phone, Users, Clock } from "lucide-react";

export default function StatCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
      <StatCard
        title="Total Appointments"
        value={247}
        icon={Calendar}
        trend={{ value: "+12% from last month", isPositive: true }}
      />
      <StatCard
        title="Calls Today"
        value={18}
        icon={Phone}
        trend={{ value: "+3 from yesterday", isPositive: true }}
      />
      <StatCard
        title="Active Contacts"
        value={892}
        icon={Users}
      />
      <StatCard
        title="Avg. Call Duration"
        value="4:32"
        icon={Clock}
        trend={{ value: "-8% from last week", isPositive: false }}
      />
    </div>
  );
}
