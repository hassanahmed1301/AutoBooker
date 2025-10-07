import { useState } from "react";
import { Search, UserPlus } from "lucide-react";
import { ContactCard } from "@/components/contact-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Contacts() {
  const [searchQuery, setSearchQuery] = useState("");

  const contacts = [
    {
      id: "1",
      name: "Sarah Johnson",
      phoneNumber: "+1 (555) 123-4567",
      email: "sarah.j@email.com",
      appointmentCount: 12,
      lastContact: "2 days ago",
    },
    {
      id: "2",
      name: "Michael Chen",
      phoneNumber: "+1 (555) 987-6543",
      email: "m.chen@company.com",
      appointmentCount: 5,
      lastContact: "1 week ago",
    },
    {
      id: "3",
      name: "Emily Davis",
      phoneNumber: "+1 (555) 456-7890",
      email: "emily.d@example.com",
      appointmentCount: 8,
      lastContact: "Yesterday",
    },
    {
      id: "4",
      name: "David Wilson",
      phoneNumber: "+1 (555) 234-5678",
      appointmentCount: 3,
      lastContact: "3 weeks ago",
    },
    {
      id: "5",
      name: "Rachel Green",
      phoneNumber: "+1 (555) 567-8901",
      email: "r.green@mail.com",
      appointmentCount: 15,
      lastContact: "Today",
    },
    {
      id: "6",
      name: "Tom Martinez",
      phoneNumber: "+1 (555) 890-1234",
      appointmentCount: 6,
      lastContact: "4 days ago",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Contacts</h1>
          <p className="text-muted-foreground mt-1">Manage your client contacts</p>
        </div>
        <Button data-testid="button-add-contact">
          <UserPlus className="h-4 w-4" />
          Add Contact
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search contacts..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          data-testid="input-search-contacts"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {contacts.map((contact) => (
          <ContactCard
            key={contact.id}
            {...contact}
            onCall={() => console.log(`Calling ${contact.name}`)}
            onMessage={() => console.log(`Messaging ${contact.name}`)}
          />
        ))}
      </div>
    </div>
  );
}
