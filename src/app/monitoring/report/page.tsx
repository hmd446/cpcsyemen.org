"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AlertTriangle, ShieldCheck, MapPin, FileText, Clock } from "lucide-react";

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
          <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 p-8 md:p-12 text-center shadow-lg">
            <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-8 text-green-600 dark:text-green-400 text-4xl">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-4">تم إرسال البلاغ بنجاح</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-10 max-w-lg mx-auto leading-relaxed">
              thank you! تم استلام بلاغك وسيتم التعامل معه بسرية تامة وفقاً لسياسات الخصوصية وأمن البيانات المعتمدة من المركز.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="btn-primary w-auto"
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
        <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 p-6 md:p-10 shadow-lg max-w-lg mx-auto">
          <div className="text-center mb-10">
            <div className="w-12 h-12 rounded-xl bg-cpcs-600 flex items-center justify-center mx-auto mb-6 text-white text-xl font-black">
              📋
            </div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-3">إبلاغ عن حالة عنف رقمي</h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              جميع البيانات تُعالج بسرية تامة. إخفاء الهوية مفعل افتراضياً لحماية الضحية.
            </p>
          </div>

          {error && (
            <div className="mb-8 p-6 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-400 text-sm leading-relaxed">
              <AlertTriangle className="w-5 h-5 mr-2 mt-0.5" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="label-field">عنوان الحالة <span className="text-red-500">*</span></label>
                <input
                  name="title"
                  type="text"
                  required
                  className="input-field"
                  placeholder="مثال: حملة تشهير تستهدف ناشطة"
                />
              </div>
              <div className="space-y-2">
                <label className="label-field">نوع العنف</label>
                <select
                  name="violence_type"
                  className="select-field"
                >
                  <option value="">اختر النوع</option>
                  {VIOLENCE_TYPES.map((t) => (
                    <option key={t.key} value={t.key}>{t.ar}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="label-field">وصف الحادثة</label>
              <textarea
                name="description"
                rows={4}
                className="textarea-field"
                placeholder="صف ما حدث دون الإفصاح عن هوية الضحية إلا عند الضرورة وبموافقتها."
              ></textarea>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="label-field">المنصة المصدر</label>
                <select name="source_platform" className="select-field">
                  <option value="">اختر المنصة</option>
                  {SOURCE_PLATFORMS.map((p) => (
                    <option key={p.key} value={p.key}>{p.ar}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="label-field">الشدة</label>
                <select name="severity" className="select-field">
                  <option value="">اختر الشدة</option>
                  {SEVERITY.map((s) => (
                    <option key={s.key} value={s.key}>{s.ar}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="label-field">كلمات مفتاحية (افصل بين الكلمات بفاصلة)</label>
              <input
                name="keywords"
                type="text"
                placeholder="مثال: تعز، فيسبوك، تشهير"
                className="input-field"
              />
            </div>

            <div className="space-y-2">
              <label className="label-field">المحافظة</label>
              <select name="location_governorate" className="select-field">
                <option value="">اختر المحافظة</option>
                {GOVERNORATES.map((g) => (
                  <option key={g.key} value={g.key}>{g.ar}</option>
                ))}
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="label-field">المدينة</label>
                <input name="location_city" type="text" className="input-field" />
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="label-field">خط العرض (Latitude)</label>
                  <input name="latitude" type="number" step="any" className="input-field" />
                </div>
                <div className="space-y-2">
                  <label className="label-field">خط الطول (Longitude)</label>
                  <input name="longitude" type="number" step="any" className="input-field" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="label-field">تاريخ وقوع الحادثة</label>
              <input name="incident_date" type="datetime-local" className="input-field" />
            </div>

            <div className="bg-cpcs-50 dark:bg-cpcs-900/20 p-6 rounded-xl border border-cpcs-100 dark:border-cpcs-900/30">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-cpcs-100 dark:bg-cpcs-900/30 flex items-center justify-center text-cpcs-700 dark:text-cpcs-300 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-cpcs-800 dark:text-cpcs-300">الخصوصية وحماية البيانات</h3>
                  <p className="text-xs text-cpcs-700 dark:text-cpcs-400 mt-1">
                    بيانات المبلغ (اسم، تواصل) تُحفظ بشكل منفصل ومقيدة الوصول (مسؤول النظام والمراجع فقط).
                  </p>
                </div>
              </div>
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
              </div>
            </div>

            <div className="space-y-2">
              <label className="label-field">مرفقات / روابط (افصل بفاصلة)</label>
              <input name="attachments" type="text" placeholder="روابط لقطات شاشة، مستندات..." className="input-field" />
            </div>

            <div className="space-y-2">
              <label className="label-field">ملاحظات داخلية (اختياري)</label>
              <textarea name="notes" rows={3} className="textarea-field" />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full btn-primary py-4 text-lg"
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
