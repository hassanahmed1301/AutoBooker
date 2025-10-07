import { QuickActionButton } from "../quick-action-button";
import { Calendar, Phone, UserPlus, Settings } from "lucide-react";

export default function QuickActionButtonExample() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6">
      <QuickActionButton
        icon={Calendar}
        label="Schedule"
        description="Book appointment"
        onClick={() => console.log("Schedule clicked")}
      />
      <QuickActionButton
        icon={Phone}
        label="Call"
        description="Make a call"
        onClick={() => console.log("Call clicked")}
      />
      <QuickActionButton
        icon={UserPlus}
        label="Add Contact"
        description="New contact"
        onClick={() => console.log("Add contact clicked")}
      />
      <QuickActionButton
        icon={Settings}
        label="Settings"
        description="Configure"
        onClick={() => console.log("Settings clicked")}
        variant="default"
      />
    </div>
  );
}
