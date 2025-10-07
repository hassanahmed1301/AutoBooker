import { ContactCard } from "../contact-card";

export default function ContactCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
      <ContactCard
        id="1"
        name="Sarah Johnson"
        phoneNumber="+1 (555) 123-4567"
        email="sarah.j@email.com"
        appointmentCount={12}
        lastContact="2 days ago"
        onCall={() => console.log("Calling Sarah Johnson")}
        onMessage={() => console.log("Messaging Sarah Johnson")}
      />
      <ContactCard
        id="2"
        name="Michael Chen"
        phoneNumber="+1 (555) 987-6543"
        email="m.chen@company.com"
        appointmentCount={5}
        lastContact="1 week ago"
        onCall={() => console.log("Calling Michael Chen")}
        onMessage={() => console.log("Messaging Michael Chen")}
      />
      <ContactCard
        id="3"
        name="Emily Davis"
        phoneNumber="+1 (555) 456-7890"
        appointmentCount={8}
        lastContact="Yesterday"
        onCall={() => console.log("Calling Emily Davis")}
        onMessage={() => console.log("Messaging Emily Davis")}
      />
    </div>
  );
}
