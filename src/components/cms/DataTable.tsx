"use client";

import { useState, useEffect } from "react";
import { Trash2, Edit3, Eye, Plus } from "lucide-react";

interface DataTableProps<T> {
  title: string;
  apiUrl: string;
  columns: { key: string; label: string }[];
  itemToRow: (item: T) => React.ReactNode[];
  onCreate?: () => void;
  onEdit?: (id: string) => void;
  onView?: (id: string) => void;
  onDelete?: (id: string) => void;
  emptyMessage?: string;
}

export function DataTable<T extends { id: string }>({
  title,
  apiUrl,
  columns,
  itemToRow,
  onCreate,
  onEdit,
  onView,
  onDelete,
  emptyMessage = "لا توجد بيانات",
}: DataTableProps<T>) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(apiUrl)
      .then((r) => r.json())
      .then((d: any) => {
        setData(d.items || d.pages || d.posts || d.services || d.careers || d.media || d.incidents || []);
        setLoading(false);
      })
      .catch(() => {
        setError("فشل في جلب البيانات");
        setLoading(false);
      });
  }, [apiUrl]);

  const handleDelete = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا العنصر؟")) return;
    try {
      const res = await fetch(apiUrl + (apiUrl.includes("?") ? "&" : "?") + "id=" + id, {
        method: "DELETE",
      });
      if (res.ok) {
        setData(data.filter((d) => d.id !== id));
      }
    } catch {
      alert("فشل في الحذف");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-10">
        <div className="flex flex-col items-center gap-2 animate-spin">
          <div className="w-8 h-8 border-4 border-cpcs-600 border-t-transparent rounded-full"></div>
          <p className="text-sm text-gray-500 dark:text-gray-400">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-10 text-red-500">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
        </div>
        <div className="flex gap-2">
          {onCreate && (
            <button
              onClick={onCreate}
              className="bg-cpcs-600 hover:bg-cpcs-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition shadow-sm"
            >
              <Plus className="w-4 h-4 mr-2" />
              إضافة جديد
            </button>
          )}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-700/50">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300">
                  {col.label}
                </th>
              ))}
              <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300 w-32">
                الإجراءات
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                  {itemToRow(item)}
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {onView && (
                        <button
                          onClick={() => onView(item.id)}
                          className="p-1.5 text-gray-400 hover:text-cpcs-600 dark:hover:text-cpcs-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                          title="عرض"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      )}
                      {onEdit && (
                        <button
                          onClick={() => onEdit(item.id)}
                          className="p-1.5 text-gray-400 hover:text-cpcs-600 dark:hover:text-cpcs-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                          title="تعديل"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition"
                          title="حذف"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
