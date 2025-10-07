import { ActiveCallPanel } from "../active-call-panel";

export default function ActiveCallPanelExample() {
  return (
    <div className="p-6 max-w-md mx-auto">
      <ActiveCallPanel
        contactName="Sarah Johnson"
        phoneNumber="+1 (555) 123-4567"
        duration="03:24"
        status="active"
        onEndCall={() => console.log("Call ended")}
      />
    </div>
  );
}
