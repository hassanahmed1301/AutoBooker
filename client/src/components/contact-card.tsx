import { User, Phone, Mail, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface ContactCardProps {
  id: string;
  name: string;
  phoneNumber: string;
  email?: string;
  appointmentCount: number;
  lastContact?: string;
  onCall?: () => void;
  onMessage?: () => void;
}

export function ContactCard({
  id,
  name,
  phoneNumber,
  email,
  appointmentCount,
  lastContact,
  onCall,
  onMessage,
}: ContactCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card className="hover-elevate" data-testid={`card-contact-${id}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12">
            <AvatarFallback className="bg-primary text-primary-foreground">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0 space-y-2">
            <div>
              <h3 className="font-medium truncate" data-testid={`text-contact-name-${id}`}>{name}</h3>
              <div className="flex flex-col gap-1 text-sm text-muted-foreground mt-1">
                <div className="flex items-center gap-1.5">
                  <Phone className="h-3 w-3" />
                  <span className="font-mono text-xs" data-testid={`text-phone-${id}`}>{phoneNumber}</span>
                </div>
                {email && (
                  <div className="flex items-center gap-1.5">
                    <Mail className="h-3 w-3" />
                    <span className="text-xs truncate" data-testid={`text-email-${id}`}>{email}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span data-testid={`text-appointment-count-${id}`}>{appointmentCount} appointments</span>
              </div>
              {lastContact && (
                <span data-testid={`text-last-contact-${id}`}>Last: {lastContact}</span>
              )}
            </div>

            <div className="flex gap-2 pt-1">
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
                onClick={onMessage}
                data-testid={`button-message-${id}`}
              >
                Message
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
