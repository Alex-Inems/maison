import TableEditor from "@/components/admin/TableEditor";

export default function EventRsvpsTablePage() {
    return (
        <TableEditor
            table="event_rsvps"
            title="Event RSVPs"
            columns={[
                { key: "id", label: "ID" },
                { key: "user_id", label: "User ID" },
                { key: "event_title", label: "Event", editable: true },
                { key: "event_date", label: "Date", editable: true },
                { key: "guests", label: "Guests", editable: true },
                { key: "status", label: "Status", editable: true, type: "select", options: ["confirmed", "cancelled"] },
                { key: "notes", label: "Notes", editable: true },
                { key: "created_at", label: "Created" },
            ]}
        />
    );
}
