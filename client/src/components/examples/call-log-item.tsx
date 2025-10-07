import { CallLogItem } from "../call-log-item";

export default function CallLogItemExample() {
  return (
    <div className="space-y-3 p-6 max-w-2xl">
      <CallLogItem
        id="1"
        contactName="John Smith"
        phoneNumber="+1 (555) 234-5678"
        type="incoming"
        duration="5:42"
        timestamp="2 hours ago"
        outcome="answered"
        onPlayback={() => console.log("Playing recording")}
      />
      <CallLogItem
        id="2"
        contactName="Lisa Anderson"
        phoneNumber="+1 (555) 876-5432"
        type="outgoing"
        duration="3:15"
        timestamp="5 hours ago"
        outcome="voicemail"
        onPlayback={() => console.log("Playing recording")}
      />
      <CallLogItem
        id="3"
        contactName="David Wilson"
        phoneNumber="+1 (555) 345-6789"
        type="missed"
        duration="0:00"
        timestamp="Yesterday"
        outcome="no-answer"
      />
    </div>
  );
}
