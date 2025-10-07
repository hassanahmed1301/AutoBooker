import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { AppointmentCard } from "@/components/appointment-card";
import { AppointmentForm } from "@/components/appointment-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Appointments() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const appointments = [
    {
      id: "1",
      clientName: "Sarah Johnson",
      phoneNumber: "+1 (555) 123-4567",
      time: "10:00 AM",
      date: "Today, Mar 15",
      status: "confirmed" as const,
    },
    {
      id: "2",
      clientName: "Michael Chen",
      phoneNumber: "+1 (555) 987-6543",
      time: "2:30 PM",
      date: "Tomorrow, Mar 16",
      status: "pending" as const,
    },
    {
      id: "3",
      clientName: "Emily Davis",
      phoneNumber: "+1 (555) 456-7890",
      time: "11:15 AM",
      date: "Mar 14",
      status: "cancelled" as const,
    },
    {
      id: "4",
      clientName: "David Wilson",
      phoneNumber: "+1 (555) 234-5678",
      time: "3:00 PM",
      date: "Mar 17",
      status: "confirmed" as const,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Appointments</h1>
          <p className="text-muted-foreground mt-1">Manage all your scheduled appointments</p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} data-testid="button-new-appointment">
          <Plus className="h-4 w-4" />
          New Appointment
        </Button>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search appointments..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-appointments"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]" data-testid="select-filter-status">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        {appointments.map((appointment) => (
          <AppointmentCard
            key={appointment.id}
            {...appointment}
            onCall={() => console.log(`Calling ${appointment.clientName}`)}
            onView={() => console.log(`Viewing appointment ${appointment.id}`)}
          />
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Schedule New Appointment</DialogTitle>
          </DialogHeader>
          <AppointmentForm
            onSubmit={(data) => {
              console.log("Appointment created:", data);
              setIsDialogOpen(false);
            }}
            onCancel={() => setIsDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
