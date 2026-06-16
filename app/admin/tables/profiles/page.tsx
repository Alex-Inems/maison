import TableEditor from "@/components/admin/TableEditor";

export default function ProfilesTablePage() {
    return (
        <TableEditor
            table="profiles"
            title="Profiles"
            columns={[
                { key: "id", label: "ID" },
                { key: "email", label: "Email" },
                { key: "name", label: "Name", editable: true },
                { key: "role", label: "Role", editable: true, type: "select", options: ["admin", "client"] },
                { key: "created_at", label: "Created" },
            ]}
        />
    );
}
