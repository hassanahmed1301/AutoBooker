import { AppointmentForm } from "../appointment-form";

export default function AppointmentFormExample() {
  return (
    <div className="p-6 max-w-2xl">
      <AppointmentForm
        onSubmit={(data) => console.log("Form submitted:", data)}
        onCancel={() => console.log("Form cancelled")}
      />
    </div>
  );
}
