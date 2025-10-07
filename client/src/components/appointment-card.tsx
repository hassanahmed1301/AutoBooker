import { Calendar, Clock, User, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AppointmentCardProps {
  id: string;
  clientName: string;
  phoneNumber: string;
  time: string;
  date: string;
  status: "confirmed" | "pending" | "cancelled";
  onCall?: () => void;
  onView?: () => void;
}

const statusConfig = {
  confirmed: { label: "Confirmed", className: "bg-chart-2/10 text-chart-2 border-chart-2/20" },
  pending: { label: "Pending", className: "bg-chart-3/10 text-chart-3 border-chart-3/20" },
  cancelled: { label: "Cancelled", className: "bg-muted text-muted-foreground border-border" },
};

export function AppointmentCard({
  id,
  clientName,
  phoneNumber,
  time,
  date,
  status,
  onCall,
  onView,
}: AppointmentCardProps) {
  const config = statusConfig[status];

  return (
    <Card className="hover-elevate" data-testid={`card-appointment-${id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium" data-testid={`text-client-name-${id}`}>{clientName}</span>
              </div>
              <Badge variant="outline" className={cn("border", config.className)} data-testid={`badge-status-${id}`}>
                {config.label}
              </Badge>
            </div>
            
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <span data-testid={`text-date-${id}`}>{date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                <span data-testid={`text-time-${id}`}>{time}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" />
                <span className="font-mono text-xs" data-testid={`text-phone-${id}`}>{phoneNumber}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onCall}
              data-testid={`button-call-${id}`}
            >
              <Phone className="h-3.5 w-3.5" />
              Call
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onView}
              data-testid={`button-view-${id}`}
            >
              View
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
