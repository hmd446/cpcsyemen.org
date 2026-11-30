"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";

export default function NewService() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [values, setValues] = useState({
    title_ar: "", title_en: "", slug: "", description_ar: "", description_en: "",
    icon: "FileText", featured_image: "", status: "published", order: 1,
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/cms/services", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("فشل في الإنشاء");
      router.push("/cms/services");
    } catch { alert("فشل في إنشاء الخدمة"); }
    finally { setSaving(false); }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-2 mb-6">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-cpcs-600 dark:hover:text-cpcs-400">
          <ArrowLeft className="w-4 h-4" /> العودة
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">إضافة خدمة جديدة</h1>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-8 shadow-sm">
        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">العنوان (عربي)</label>
              <input name="title_ar" defaultValue={values.title_ar} className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 outline-none" onChange={(e) => setValues({...values, title_ar: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">العنوان (إنجليزي)</label>
              <input name="title_en" defaultValue={values.title_en} className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 outline-none" onChange={(e) => setValues({...values, title_en: e.target.value})} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">الرابط المختصر (slug)</label>
            <input name="slug" defaultValue={values.slug} className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 outline-none" onChange={(e) => setValues({...values, slug: e.target.value})} />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">الوصف (عربي)</label>
              <textarea name="description_ar" defaultValue={values.description_ar} rows={5} className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 outline-none" onChange={(e) => setValues({...values, description_ar: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">الوصف (إنجليزي)</label>
              <textarea name="description_en" defaultValue={values.description_en} rows={5} className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 outline-none" onChange={(e) => setValues({...values, description_en: e.target.value})} />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">الأيقونة (اسم أيقونة Lucide)</label>
              <input name="icon" defaultValue={values.icon} className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 outline-none" onChange={(e) => setValues({...values, icon: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">ترتيب العرض</label>
              <input name="order" type="number" defaultValue={values.order} className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 outline-none" onChange={(e) => setValues({...values, order: Number(e.target.value)})} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">الصورة البارزة</label>
            <input name="featured_image" defaultValue={values.featured_image} className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 outline-none" onChange={(e) => setValues({...values, featured_image: e.target.value})} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">الحالة</label>
            <select name="status" defaultValue={values.status} className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 outline-none" onChange={(e) => setValues({...values, status: e.target.value})}>
              <option value="published">منشور</option>
              <option value="draft">مسودة</option>
              <option value="archived">مؤرشف</option>
            </select>
          </div>
          <button type="submit" disabled={saving} className="flex items-center gap-2 w-auto bg-cpcs-600 hover:bg-cpcs-700 disabled:opacity-60 text-white font-semibold px-6 py-2.5 rounded-xl transition shadow-lg shadow-cpcs-600/20">
            <Save className="w-4 h-4" /> {saving ? "جاري الحفظ..." : "حفظ الخدمة"}
          </button>
        </form>
      </div>
    </div>
  );
}
