"use client";
export const dynamic = "force-dynamic";

import { DataTable } from "@/components/cms/DataTable";
export default function CMSPosts() {
  return (
    <DataTable
      title="إدارة المقالات"
      apiUrl="/api/cms/posts"
      columns={[
        { key: "title_ar", label: "العنوان (عربي)" },
        { key: "title_en", label: "العنوان (إنجليزي)" },
        { key: "category", label: "التصنيف" },
        { key: "status", label: "الحالة" },
      ]}
      itemToRow={(item: any) => [
        <td key="1" className="text-gray-900 dark:text-white font-medium">{item.title_ar}</td>,
        <td key="2" className="text-gray-700 dark:text-gray-300">{item.title_en}</td>,
        <td key="3" className="text-gray-700 dark:text-gray-300">{item.category}</td>,
        <td key="4" className="text-gray-700 dark:text-gray-300">
          <span className={`px-2 py-1 rounded text-xs font-semibold ${
            item.status === "published"
              ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300"
              : "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
          }`}>
            {item.status === "published" ? "منشور" : "مسودة"}
          </span>
        </td>,
      ]}
      onCreate={() => {
        window.location.href = "/cms/posts/new";
      }}
      onEdit={(id) => {
        window.location.href = `/cms/posts/${id}/edit`;
      }}
      emptyMessage="لا توجد مقالات. أضف مقالاً جديداً للبدء."
    />
  );
}
