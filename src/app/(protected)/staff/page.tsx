import { StaffPanel } from "@/features/staffs/components/staff-panel";

export default function StaffPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Staff</h1>
        <p className="text-muted-foreground">
          Add owners, managers, waiters and chefs to your restaurant.
        </p>
      </div>

      <StaffPanel />
    </section>
  );
}
