"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const VIOLENCE_TYPES = [
  { key: "hate_speech", ar: "خطاب الكراهية" },
  { key: "harassment", ar: "التحرش / المطاردة" },
  { key: "doxxing", ar: "نشر بيانات شخصية (دوكسينغ)" },
  { key: "threats", ar: "التهديد والابتزاز" },
  { key: "defamation", ar: "التشهير والافتراء" },
  { key: "incitement", ar: "التحريض على العنف" },
  { key: "non_consensual_images", ar: "نشر صور/فيديو بدون consent" },
  { key: "impersonation", ar: "انتحال الشخصية" },
  { key: "other", ar: "أخرى" },
];

const SOURCE_PLATFORMS = [
  { key: "facebook", ar: "فيسبوك" },
  { key: "twitter_x", ar: "إكس (تويتر سابقًا)" },
  { key: "instagram", ar: "إنستغرام" },
  { key: "tiktok", ar: "تيك توك" },
  { key: "whatsapp", ar: "واتساب" },
  { key: "telegram", ar: "تليجرام" },
  { key: "local_media", ar: "وسائل إعلام محلية" },
  { key: "website", ar: "موقع إلكتروني" },
  { key: "other", ar: "أخرى" },
];

const GOVERNORATES = [
  { key: "taiz", ar: "تعز" },
  { key: "aden", ar: "عدن" },
  { key: "sanaa", ar: "صنعاء" },
  { key: "hodeidah", ar: "الحديدة" },
  { key: "hadramout", ar: "حضرموت" },
  { key: "iyy", ar: "إب" },
  { key: "dhamar", ar: "ذمار" },
  { key: "hajjah", ar: "حجة" },
  { key: "amarah", ar: "عمران" },
  { key: "other", ar: "أخرى / غير محددة" },
];

const SEVERITY = [
  { key: "low", ar: "منخفضة" },
  { key: "medium", ar: "متوسطة" },
  { key: "high", ar: "عالية" },
  { key: "critical", ar: "حرجة" },
];

export default function ReportPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const formData = new FormData(e.target as HTMLFormElement);
    const data: Record<string, string> = {};
    formData.forEach((val, key) => {
      data[key] = val as string;
    });

    // Convert keywords and attachments from comma-separated to arrays
    const payload = {
      ...data,
      keywords: data.keywords.split(",").map((k) => k.trim()).filter(Boolean),
      attachments: data.attachments.split(",").map((a) => a.trim()).filter(Boolean),
      latitude: data.latitude ? parseFloat(data.latitude) : null,
      longitude: data.longitude ? parseFloat(data.longitude) : null,
      incident_date: data.incident_date || new Date().toISOString(),
      anonymized: data.anonymized === "on",
      is_duplicate: data.is_duplicate === "on",
      is_incomplete: data.is_incomplete === "on",
    };

    try {
      const res = await fetch("/api/monitoring/incidents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("فشل في إرسال البلاغ");
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ غير متوقع");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <main className="max-w-2xl mx-auto px-4 md:px-8 py-12">
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-8 md:p-12 text-center shadow-lg">
            <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6 text-green-600 dark:text-green-400 text-3xl">
              ✅
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">تم إرسال البلاغ بنجاح</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto">
              thank you! تم استلام بلاغك وسيتم التعامل معه بسرية تامة وفقاً لسياسات الخصوصية وأمن البيانات المعتمدة من المركز.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="bg-cpcs-600 hover:bg-cpcs-700 text-white px-8 py-3 rounded-xl font-medium transition"
            >
              الإبلاغ عن حالة أخرى
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 md:p-10 shadow-lg max-w-lg mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">إبلاغ عن حالة عنف رقمي</h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              جميع البيانات تُعالج بسرية تامة. إخفاء الهوية مفعل افتراضياً لحماية الضحية.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  عنوان الحالة <span className="text-red-500">*</span>
                </label>
                <input
                  name="title"
                  type="text"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  نوع العنف
                </label>
                <select
                  name="violence_type"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
                >
                  <option value="">اختر النوع</option>
                  {VIOLENCE_TYPES.map((t) => (
                    <option key={t.key} value={t.key}>
                      {t.ar}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                وصف الحادثة
              </label>
              <textarea
                name="description"
                rows={4}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
              ></textarea>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  المنصة المصدر
                </label>
                <select
                  name="source_platform"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
                >
                  <option value="">اختر المنصة</option>
                  {SOURCE_PLATFORMS.map((p) => (
                    <option key={p.key} value={p.key}>
                      {p.ar}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  الشدة
                </label>
                <select
                  name="severity"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
                >
                  <option value="">اختر الشدة</option>
                  {SEVERITY.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.ar}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                كلمات مفتاحية (افصل بين الكلمات بفاصلة)
              </label>
              <input
                name="keywords"
                type="text"
                placeholder="مثال: تعز، فيسبوك، تشهير"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                المحافظة
              </label>
                <select
                  name="location_governorate"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
                >
                  <option value="">اختر المحافظة</option>
                  {GOVERNORATES.map((g) => (
                    <option key={g.key} value={g.key}>
                      {g.ar}
                    </option>
                  ))}
                </select>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  المدينة
                </label>
                <input
                  name="location_city"
                  type="text"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    خط العرض (Latitude)
                  </label>
                  <input
                    name="latitude"
                    type="number"
                    step="any"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    خط الطول (Longitude)
                  </label>
                  <input
                    name="longitude"
                    type="number"
                    step="any"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                تاريخ وقوع الحادثة
              </label>
              <input
                name="incident_date"
                type="datetime-local"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
              />
            </div>

            <div className="bg-cpcs-50 dark:bg-cpcs-900/20 p-4 rounded-xl border border-cpcs-100 dark:border-cpcs-900/30">
              <h3 className="text-sm font-bold text-cpcs-800 dark:text-cpcs-300 mb-3">الخصوصية وحماية البيانات</h3>
              <div className="space-y-3 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    name="anonymized"
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 text-cpcs-600 focus:ring-cpcs-500 border-gray-300 rounded"
                  />
                  <span className="text-gray-700 dark:text-gray-300">إخفاء هوية الضحية (مفعل افتراضياً)</span>
                </label>
                <p className="text-xs text-cpcs-700 dark:text-cpcs-400">
                  بيانات المبلغ (اسم، تواصل) تُحفظ بشكل منفصل ومقيدة الوصول (مسؤول النظام والمراجع فقط).
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                مرفقات / روابط (افصل بفاصلة)
              </label>
              <input
                name="attachments"
                type="text"
                placeholder="روابط لقطات شاشة، مستندات..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                ملاحظات داخلية (اختياري)
              </label>
              <textarea
                name="notes"
                rows={3}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-cpcs-600 hover:bg-cpcs-700 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition shadow-lg shadow-cpcs-600/20"
            >
              {submitting ? "جاري الإرسال..." : "إرسال البلاغ"}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
