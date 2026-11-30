"use client";
export const dynamic = "force-dynamic";

import { DataTable } from "@/components/cms/DataTable";
export default function CMSCareers() {
  return (
    <DataTable
      title="إدارة الوظائف"
      apiUrl="/api/cms/careers"
      columns={[
        { key: "title_ar", label: "العنوان (عربي)" },
        { key: "title_en", label: "العنوان (إنجليزي)" },
        { key: "location_ar", label: "الموقع" },
        { key: "deadline", label: "آخر موعد" },
      ]}
      itemToRow={(item: any) => [
        <td key="1" className="text-gray-900 dark:text-white font-medium">{item.title_ar}</td>,
        <td key="2" className="text-gray-700 dark:text-gray-300">{item.title_en}</td>,
        <td key="3" className="text-gray-700 dark:text-gray-300">{item.location_ar}</td>,
        <td key="4" className="text-gray-700 dark:text-gray-300">{item.deadline}</td>,
      ]}
      onCreate={() => {
        window.location.href = "/cms/careers/new";
      }}
      onEdit={(id) => {
        window.location.href = `/cms/careers/${id}/edit`;
      }}
      emptyMessage="لا توجد وظائف. أضف وظيفة جديدة للبدء."
    />
  );
}
