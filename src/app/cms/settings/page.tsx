"use client";
export const dynamic = "force-dynamic";

import { useState, useEffect } from "react";
import { Save, Info } from "lucide-react";
const fields = [
  { key: "site_name_ar", label: "اسم الموقع (عربي)", type: "text" },
  { key: "site_name_en", label: "اسم الموقع (إنجليزي)", type: "text" },
  { key: "site_tagline_ar", label: "الشعار الوصف (عربي)", type: "text" },
  { key: "site_tagline_en", label: "الشعار الوصف (إنجليزي)", type: "text" },
  { key: "contact_email", label: "البريد الإلكتروني", type: "email" },
  { key: "contact_phone", label: "رقم الهاتف", type: "text" },
  { key: "contact_address_ar", label: "العنوان (عربي)", type: "text" },
  { key: "contact_address_en", label: "العنوان (إنجليزي)", type: "text" },
  { key: "primary_color", label: "اللون الأساسي", type: "color" },
  { key: "facebook_url", label: "رابط فيسبوك", type: "url" },
  { key: "twitter_url", label: "رابط تويتر", type: "url" },
  { key: "linkedin_url", label: "رابط لينكد إن", type: "url" },
  { key: "telegram_url", label: "رابط تليجرام", type: "url" },
  { key: "whatsapp_url", label: "رابط واتساب", type: "url" },
];
export default function CMSSettings() {
  const [settings, setSettings] = useState<any>({});
  const [values, setValues] = useState<any>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    fetch("/api/cms/settings")
      .then((r) => r.json())
      .then((d) => {
        setSettings(d.settings || {});
        setValues(d.settings || {});
      });
  }, []);
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/cms/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("فشل في الحفظ");
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      alert("فشل في حفظ الإعدادات");
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">الإعدادات</h1>
        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
          تخصيص مظهر ومعلومات الموقع العام
        </p>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-8 shadow-sm">
        <form onSubmit={handleSave} className="space-y-6">
          {fields.map((f) => (
            <div key={f.key} className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                {f.label}
              </label>
              {f.type === "color" ? (
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    name={f.key}
                    defaultValue={settings[f.key] || "#16a34a"}
                    className="w-10 h-10 rounded-lg cursor-pointer border-0 bg-transparent"
                    onChange={(e) =>
                      setValues({ ...values, [f.key]: e.target.value })
                    }
                  />
                  <span className="text-xs text-gray-500 dark:text-gray-500">
                    {values[f.key] || settings[f.key] || "#16a34a"}
                  </span>
                </div>
              ) : (
                <input
                  type={f.type}
                  name={f.key}
                  defaultValue={settings[f.key] || ""}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
                  onChange={(e) =>
                    setValues({ ...values, [f.key]: e.target.value })
                  }
                />
              )}
            </div>
          ))}
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 w-auto bg-cpcs-600 hover:bg-cpcs-700 disabled:opacity-60 text-white font-semibold px-6 py-2.5 rounded-xl transition shadow-lg shadow-cpcs-600/20"
          >
            <Save className="w-4 h-4" />
            {saving ? "جاري الحفظ..." : "حفظ التغييرات"}
          </button>
          {saved && (
            <div className="mt-4 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 text-green-700 dark:text-green-300 text-sm flex items-center gap-2">
              <Info className="w-4 h-4" />
              تم حفظ الإعدادات بنجاح
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
