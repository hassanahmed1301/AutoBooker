import { useState } from "react";
import { Search, Phone } from "lucide-react";
import { CallLogItem } from "@/components/call-log-item";
import { ActiveCallPanel } from "@/components/active-call-panel";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export default function Calls() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [activeCall, setActiveCall] = useState(false);

  const callLogs = [
    {
      id: "1",
      contactName: "John Smith",
      phoneNumber: "+1 (555) 234-5678",
      type: "incoming" as const,
      duration: "5:42",
      timestamp: "2 hours ago",
      outcome: "answered" as const,
    },
    {
      id: "2",
      contactName: "Lisa Anderson",
      phoneNumber: "+1 (555) 876-5432",
      type: "outgoing" as const,
      duration: "3:15",
      timestamp: "5 hours ago",
      outcome: "voicemail" as const,
    },
    {
      id: "3",
      contactName: "David Wilson",
      phoneNumber: "+1 (555) 345-6789",
      type: "missed" as const,
      duration: "0:00",
      timestamp: "Yesterday",
      outcome: "no-answer" as const,
    },
    {
      id: "4",
      contactName: "Rachel Green",
      phoneNumber: "+1 (555) 567-8901",
      type: "incoming" as const,
      duration: "8:22",
      timestamp: "2 days ago",
      outcome: "answered" as const,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Calls</h1>
          <p className="text-muted-foreground mt-1">View call history and manage active calls</p>
        </div>
        <Button onClick={() => setActiveCall(!activeCall)} data-testid="button-start-call">
          <Phone className="h-4 w-4" />
          Start Call
        </Button>
      </div>

      {activeCall && (
        <ActiveCallPanel
          contactName="Sarah Johnson"
          phoneNumber="+1 (555) 123-4567"
          duration="03:24"
          status="active"
          onEndCall={() => setActiveCall(false)}
        />
      )}

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search calls..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-calls"
          />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[180px]" data-testid="select-filter-type">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="incoming">Incoming</SelectItem>
            <SelectItem value="outgoing">Outgoing</SelectItem>
            <SelectItem value="missed">Missed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        {callLogs.map((call) => (
          <CallLogItem
            key={call.id}
            {...call}
            onPlayback={() => console.log(`Playing recording for ${call.contactName}`)}
          />
        ))}
      </div>
    </div>
  );
}
