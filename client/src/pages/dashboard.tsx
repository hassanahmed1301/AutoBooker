import { Calendar, Phone, Users, Clock, Plus } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { UpcomingTimeline } from "@/components/upcoming-timeline";
import { AppointmentCard } from "@/components/appointment-card";
import { QuickActionButton } from "@/components/quick-action-button";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Dashboard() {
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);

  const todaySchedule = [
    { id: "1", time: "10:00", clientName: "Sarah Johnson", status: "confirmed" as const },
    { id: "2", time: "11:30", clientName: "Michael Chen", status: "pending" as const },
    { id: "3", time: "14:00", clientName: "Emily Davis", status: "confirmed" as const },
    { id: "4", time: "15:30", clientName: "David Wilson", status: "confirmed" as const },
  ];

  const upcomingAppointments = [
    {
      id: "1",
      clientName: "Sarah Johnson",
      phoneNumber: "+1 (555) 123-4567",
      time: "10:00 AM",
      date: "Today",
      status: "confirmed" as const,
    },
    {
      id: "2",
      clientName: "Michael Chen",
      phoneNumber: "+1 (555) 987-6543",
      time: "11:30 AM",
      date: "Today",
      status: "pending" as const,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's your overview</p>
        </div>
        <Button onClick={() => setShowAppointmentForm(!showAppointmentForm)} data-testid="button-new-appointment">
          <Plus className="h-4 w-4" />
          New Appointment
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold">Upcoming Appointments</h2>
          {upcomingAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              {...appointment}
              onCall={() => console.log(`Calling ${appointment.clientName}`)}
              onView={() => console.log(`Viewing appointment ${appointment.id}`)}
            />
          ))}
        </div>

        <div className="space-y-6">
          <UpcomingTimeline items={todaySchedule} />
          
          <div className="grid grid-cols-2 gap-3">
            <QuickActionButton
              icon={Calendar}
              label="Schedule"
              onClick={() => console.log("Schedule clicked")}
            />
            <QuickActionButton
              icon={Phone}
              label="Call"
              onClick={() => console.log("Call clicked")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
