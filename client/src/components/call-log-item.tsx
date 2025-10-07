import { PhoneIncoming, PhoneOutgoing, PhoneMissed, Play, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CallLogItemProps {
  id: string;
  contactName: string;
  phoneNumber: string;
  type: "incoming" | "outgoing" | "missed";
  duration: string;
  timestamp: string;
  outcome?: "answered" | "voicemail" | "busy" | "no-answer";
  onPlayback?: () => void;
}

const typeConfig = {
  incoming: { icon: PhoneIncoming, label: "Incoming", color: "text-chart-2" },
  outgoing: { icon: PhoneOutgoing, label: "Outgoing", color: "text-chart-4" },
  missed: { icon: PhoneMissed, label: "Missed", color: "text-destructive" },
};

const outcomeConfig = {
  answered: { label: "Answered", className: "bg-chart-2/10 text-chart-2 border-chart-2/20" },
  voicemail: { label: "Voicemail", className: "bg-chart-3/10 text-chart-3 border-chart-3/20" },
  busy: { label: "Busy", className: "bg-destructive/10 text-destructive border-destructive/20" },
  "no-answer": { label: "No Answer", className: "bg-muted text-muted-foreground border-border" },
};

export function CallLogItem({
  id,
  contactName,
  phoneNumber,
  type,
  duration,
  timestamp,
  outcome,
  onPlayback,
}: CallLogItemProps) {
  const typeInfo = typeConfig[type];
  const TypeIcon = typeInfo.icon;

  return (
    <Card className="hover-elevate" data-testid={`card-call-log-${id}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className={cn("flex h-9 w-9 items-center justify-center rounded-md bg-muted", typeInfo.color)}>
              <TypeIcon className="h-4 w-4" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-medium truncate" data-testid={`text-contact-name-${id}`}>{contactName}</p>
                {outcome && (
                  <Badge variant="outline" className={cn("border text-xs", outcomeConfig[outcome].className)} data-testid={`badge-outcome-${id}`}>
                    {outcomeConfig[outcome].label}
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="font-mono text-xs" data-testid={`text-phone-${id}`}>{phoneNumber}</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span className="font-mono text-xs" data-testid={`text-duration-${id}`}>{duration}</span>
                </span>
                <span className="text-xs" data-testid={`text-timestamp-${id}`}>{timestamp}</span>
              </div>
            </div>
          </div>

          {onPlayback && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onPlayback}
              data-testid={`button-playback-${id}`}
            >
              <Play className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
