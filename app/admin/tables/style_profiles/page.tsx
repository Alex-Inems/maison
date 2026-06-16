import TableEditor from "@/components/admin/TableEditor";

export default function StyleProfilesTablePage() {
    return (
        <TableEditor
            table="style_profiles"
            title="Style Profiles"
            columns={[
                { key: "id", label: "ID" },
                { key: "user_id", label: "User ID" },
                { key: "archetype_name", label: "Archetype" },
                { key: "archetype", label: "Archetype ID" },
                { key: "scores", label: "Scores" },
                { key: "capsule_ids", label: "Capsule" },
                { key: "created_at", label: "Created" },
            ]}
        />
    );
}
