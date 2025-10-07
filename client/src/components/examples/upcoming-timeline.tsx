import { UpcomingTimeline } from "../upcoming-timeline";

export default function UpcomingTimelineExample() {
  const items = [
    { id: "1", time: "10:00", clientName: "Sarah Johnson", status: "confirmed" as const },
    { id: "2", time: "11:30", clientName: "Michael Chen", status: "pending" as const },
    { id: "3", time: "14:00", clientName: "Emily Davis", status: "confirmed" as const },
    { id: "4", time: "15:30", clientName: "David Wilson", status: "confirmed" as const },
  ];

  return (
    <div className="p-6 max-w-md">
      <UpcomingTimeline items={items} />
    </div>
  );
}
