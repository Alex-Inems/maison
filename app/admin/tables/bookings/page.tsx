import TableEditor from "@/components/admin/TableEditor";

export default function BookingsTablePage() {
    return (
        <TableEditor
            table="bookings"
            title="Bookings"
            columns={[
                { key: "id", label: "ID" },
                { key: "user_id", label: "User ID" },
                { key: "service_type", label: "Service", editable: true },
                { key: "appointment_date", label: "Date", editable: true },
                { key: "appointment_time", label: "Time", editable: true },
                { key: "status", label: "Status", editable: true, type: "select", options: ["pending", "confirmed", "cancelled", "completed"] },
                { key: "notes", label: "Notes", editable: true },
                { key: "created_at", label: "Created" },
            ]}
        />
    );
}
