import TableEditor from "@/components/admin/TableEditor";

export default function SavedLooksTablePage() {
    return (
        <TableEditor
            table="saved_looks"
            title="Saved Looks"
            columns={[
                { key: "id", label: "ID" },
                { key: "user_id", label: "User ID" },
                { key: "name", label: "Name", editable: true },
                { key: "occasion", label: "Occasion", editable: true },
                { key: "harmony_score", label: "Harmony", editable: true },
                { key: "item_ids", label: "Items" },
                { key: "created_at", label: "Created" },
            ]}
        />
    );
}
