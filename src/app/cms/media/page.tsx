"use client";
export const dynamic = "force-dynamic";

import { DataTable } from "@/components/cms/DataTable";
export default function CMSMedia() {
  return (
    <DataTable
      title="إدارة الوسائط"
      apiUrl="/api/cms/media"
      columns={[
        { key: "original_name", label: "اسم الملف" },
        { key: "mime_type", label: "النوع" },
        { key: "size", label: "الحجم" },
        { key: "uploaded_at", label: "تاريخ الرفع" },
      ]}
      itemToRow={(item: any) => [
        <td key="1" className="text-gray-900 dark:text-white font-medium">{item.original_name}</td>,
        <td key="2" className="text-gray-700 dark:text-gray-300 text-xs">{item.mime_type}</td>,
        <td key="3" className="text-gray-700 dark:text-gray-300 text-xs">{Math.round(item.size / 1024)} KB</td>,
        <td key="4" className="text-gray-700 dark:text-gray-300 text-xs">{new Date(item.created_at || item.uploaded_at).toLocaleDateString("ar-SA")}</td>,
      ]}
      onCreate={() => {
        alert("يمكنك رفع الوسائط مباشرة من محرر المحتوى.");
      }}
      emptyMessage="لا توجد وسائط مرفوعة."
    />
  );
}
