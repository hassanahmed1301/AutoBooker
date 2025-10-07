import { Phone, Mic, MicOff, Volume2, VolumeX, PhoneOff } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";

interface ActiveCallPanelProps {
  contactName: string;
  phoneNumber: string;
  duration: string;
  status: "connecting" | "active" | "on-hold";
  onEndCall?: () => void;
}

export function ActiveCallPanel({
  contactName,
  phoneNumber,
  duration,
  status,
  onEndCall,
}: ActiveCallPanelProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);

  const statusConfig = {
    connecting: { label: "Connecting...", className: "bg-chart-3/10 text-chart-3 border-chart-3/20" },
    active: { label: "Active Call", className: "bg-chart-2/10 text-chart-2 border-chart-2/20" },
    "on-hold": { label: "On Hold", className: "bg-chart-3/10 text-chart-3 border-chart-3/20" },
  };

  const initials = contactName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card className="border-2" data-testid="card-active-call">
      <CardContent className="p-6">
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-3">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="text-center">
              <h3 className="text-xl font-semibold" data-testid="text-contact-name">{contactName}</h3>
              <p className="text-sm text-muted-foreground font-mono" data-testid="text-phone-number">{phoneNumber}</p>
            </div>
            <Badge variant="outline" className={`border ${statusConfig[status].className}`} data-testid="badge-call-status">
              {statusConfig[status].label}
            </Badge>
          </div>

          <div className="text-center">
            <div className="text-3xl font-mono font-bold" data-testid="text-call-duration">{duration}</div>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant={isMuted ? "default" : "outline"}
              size="icon"
              className="h-12 w-12 rounded-full"
              onClick={() => {
                setIsMuted(!isMuted);
                console.log(`Microphone ${!isMuted ? "muted" : "unmuted"}`);
              }}
              data-testid="button-toggle-mute"
            >
              {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </Button>

            <Button
              variant="destructive"
              size="icon"
              className="h-14 w-14 rounded-full"
              onClick={() => {
                onEndCall?.();
                console.log("Call ended");
              }}
              data-testid="button-end-call"
            >
              <PhoneOff className="h-6 w-6" />
            </Button>

            <Button
              variant={isSpeakerOn ? "default" : "outline"}
              size="icon"
              className="h-12 w-12 rounded-full"
              onClick={() => {
                setIsSpeakerOn(!isSpeakerOn);
                console.log(`Speaker ${!isSpeakerOn ? "on" : "off"}`);
              }}
              data-testid="button-toggle-speaker"
            >
              {isSpeakerOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
