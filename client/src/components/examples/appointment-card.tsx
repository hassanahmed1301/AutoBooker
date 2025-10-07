import { AppointmentCard } from "../appointment-card";

export default function AppointmentCardExample() {
  return (
    <div className="space-y-4 p-6 max-w-2xl">
      <AppointmentCard
        id="1"
        clientName="Sarah Johnson"
        phoneNumber="+1 (555) 123-4567"
        time="10:00 AM"
        date="Today, Mar 15"
        status="confirmed"
        onCall={() => console.log("Calling Sarah Johnson")}
        onView={() => console.log("Viewing appointment")}
      />
      <AppointmentCard
        id="2"
        clientName="Michael Chen"
        phoneNumber="+1 (555) 987-6543"
        time="2:30 PM"
        date="Tomorrow, Mar 16"
        status="pending"
        onCall={() => console.log("Calling Michael Chen")}
        onView={() => console.log("Viewing appointment")}
      />
      <AppointmentCard
        id="3"
        clientName="Emily Davis"
        phoneNumber="+1 (555) 456-7890"
        time="11:15 AM"
        date="Mar 14"
        status="cancelled"
        onCall={() => console.log("Calling Emily Davis")}
        onView={() => console.log("Viewing appointment")}
      />
    </div>
  );
}
