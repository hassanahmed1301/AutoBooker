import { Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface TimelineItem {
  id: string;
  time: string;
  clientName: string;
  status: "confirmed" | "pending";
}

interface UpcomingTimelineProps {
  items: TimelineItem[];
}

export function UpcomingTimeline({ items }: UpcomingTimelineProps) {
  return (
    <Card data-testid="card-upcoming-timeline">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Today's Schedule
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">No appointments scheduled for today</p>
        ) : (
          items.map((item, index) => (
            <div
              key={item.id}
              className={cn(
                "flex items-center gap-3 pb-3",
                index !== items.length - 1 && "border-b border-border"
              )}
              data-testid={`timeline-item-${item.id}`}
            >
              <div className="flex items-center justify-center h-10 w-16 rounded-md bg-muted shrink-0">
                <span className="text-sm font-medium font-mono" data-testid={`text-time-${item.id}`}>{item.time}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate" data-testid={`text-client-${item.id}`}>{item.clientName}</p>
              </div>
              <Badge
                variant="outline"
                className={cn(
                  "border shrink-0",
                  item.status === "confirmed"
                    ? "bg-chart-2/10 text-chart-2 border-chart-2/20"
                    : "bg-chart-3/10 text-chart-3 border-chart-3/20"
                )}
                data-testid={`badge-status-${item.id}`}
              >
                {item.status === "confirmed" ? "Confirmed" : "Pending"}
              </Badge>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
