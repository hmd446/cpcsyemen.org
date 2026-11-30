"use client";

import { useState, useCallback } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MapLocationPicker } from "@/components/monitoring/MapLocationPicker";
import {
  AlertTriangle,
  ShieldCheck,
  MapPin,
  FileText,
  Clock,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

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
  { key: "low", ar: "منخفضة", color: "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300 border-green-200 dark:border-green-800" },
  { key: "medium", ar: "متوسطة", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300 border-amber-200 dark:border-amber-800" },
  { key: "high", ar: "عالية", color: "bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300 border-orange-200 dark:border-orange-800" },
  { key: "critical", ar: "حرجة", color: "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-300 border-red-200 dark:border-red-800" },
];

const STEPS = [
  { id: "details", title: "تفاصيل الحالة", en: "Incident Details" },
  { id: "location", title: "الموقع", en: "Location" },
  { id: "privacy", title: "الخصوصية", en: "Privacy" },
  { id: "review", title: "مراجعة وإرسال", en: "Review & Submit" },
];

export default function ReportPage() {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fieldTouched, setFieldTouched] = useState<Record<string, boolean>>({});

  const [form, setForm] = useState({
    title: "",
    violence_type: "",
    description: "",
    source_platform: "",
    severity: "",
    keywords: "",
    governorate: "",
    city: "",
    latitude: null as number | null,
    longitude: null as number | null,
    incident_date: "",
    anonymized: true,
    attachments: "",
    notes: "",
  });

  const currentStep = STEPS[step];

  // Field validation
  const validateField = useCallback((name: string, value: any): string | null => {
    switch (name) {
      case "title":
        if (!value || value.trim().length === 0) return "هذا الحقل مطلوب";
        if (value.trim().length < 5) return "العنوان قصير جداً (أقل من 5 أحرف)";
        return null;
      case "violence_type":
        if (!value) return "يرجى اختيار نوع العنف";
        return null;
      case "description":
        if (!value || value.trim().length === 0) return "هذا الحقل مطلوب";
        if (value.trim().length < 20) return "الرجاء شرح الحادثة بشكل أوضح (20 حرف على الأقل)";
        return null;
      case "source_platform":
        if (!value) return "يرجى اختيار المنصة المصدر";
        return null;
      case "severity":
        if (!value) return "يرجى اختيار شدة الحالة";
        return null;
      case "governorate":
        if (!value) return "يرجى اختيار المحافظة";
        return null;
      default:
        return null;
    }
  }, []);

  const markTouched = (name: string) => {
    setFieldTouched((prev) => ({ ...prev, [name]: true }));
  };

  const setField = (name: string, value: any) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateCurrentStep = () => {
    const newErrors: Record<string, string> = {};
    let valid = true;

    if (step === 0) {
      // details
      const check: [string, any][] = [
        ["title", form.title],
        ["violence_type", form.violence_type],
        ["description", form.description],
        ["source_platform", form.source_platform],
        ["severity", form.severity],
      ];
      for (const [name, value] of check) {
        const err = validateField(name, value);
        if (err) {
          newErrors[name] = err;
          valid = false;
        }
      }
    } else if (step === 1) {
      // location
      const check: [string, any][] = [
        ["governorate", form.governorate],
        ["city", form.city],
      ];
      for (const [name, value] of check) {
        const err = validateField(name, value);
        if (err) {
          newErrors[name] = err;
          valid = false;
        }
      }
      if (!form.latitude || !form.longitude) {
        newErrors["location"] = "يرجى اختيار الموقع على الخريطة";
        valid = false;
      }
    }

    setErrors(newErrors);
    return valid;
  };

  const nextStep = () => {
    if (validateCurrentStep()) {
      setStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    }
  };

  const prevStep = () => {
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    setSubmitting(true);
    setErrors({});

    const payload = {
      ...form,
      keywords: form.keywords.split(",").map((k) => k.trim()).filter(Boolean),
      attachments: form.attachments.split(",").map((a) => a.trim()).filter(Boolean),
      incident_date: form.incident_date || new Date().toISOString(),
      anonymized: form.anonymized,
      latitude: form.latitude ?? null,
      longitude: form.longitude ?? null,
    };

    try {
      const res = await fetch("/api/monitoring/incidents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errText = await res.text().catch(() => "فشل في إرسال البلاغ");
        throw new Error(errText || "فشل في إرسال البلاغ");
      }
      setSubmitted(true);
    } catch (err) {
      setErrors({ _form: err instanceof Error ? err.message : "حدث خطأ غير متوقع" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleGeoLocation = () => {
    if (!navigator.geolocation) {
      setErrors({ ...errors, location: "متصفحك لا يدعم تحديد الموقع الجغرافي" });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((prev) => ({
          ...prev,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        }));
      },
      () => {
        setErrors({ ...errors, location: "تعذر تحديد الموقع تلقائياً. يرجى تحديده يدوياً على الخريطة." });
      }
    );
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <main className="max-w-2xl mx-auto px-4 md:px-8 py-16">
          <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 p-8 md:p-12 text-center shadow-lg max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-8 text-green-600 dark:text-green-400 text-4xl">
              <CheckCircle2 className="w-8 h-8" />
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

  const progress = ((step) / (STEPS.length - 1)) * 100;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex justify-between mb-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            {STEPS.map((s, i) => (
              <span
                key={s.id}
                className={`flex items-center gap-1.5 ${i <= step ? "text-cpcs-600 dark:text-cpcs-400 font-bold" : "text-gray-400"}`}
              >
                {i <= step ? <CheckCircle2 className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                {s.title}
              </span>
            ))}
          </div>
          <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-cpcs-600 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">الخطوة {step + 1} من {STEPS.length}</span>
            <span className="text-cpcs-600 dark:text-cpcs-400 font-medium">
              {currentStep.en} — {currentStep.title}
            </span>
          </div>
        </div>

        <div
          className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 p-6 md:p-10 shadow-lg max-w-lg mx-auto"
        >
          <div className="text-center mb-8">
            <div className="w-10 h-10 rounded-xl bg-cpcs-600 flex items-center justify-center mx-auto mb-4 text-white text-xl font-black">
              📋
            </div>
            <h1 className="text-2xl font-black text-gray-900 dark:text-white mb-2">إبلاغ عن حالة عنف رقمي</h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              جميع البيانات تُعالج بسرية تامة. إخفاء الهوية مفعل افتراضياً لحماية الضحية.
            </p>
          </div>

          {errors._form && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-400 text-sm leading-relaxed">
              <AlertTriangle className="w-4 h-4 mr-2 mt-0.5" />
              {errors._form}
            </div>
          )}

          {/* STEP 1: Details */}
          {step === 0 && (
            <form className="space-y-6">
              <div className="space-y-3">
                <label className="label-field">عنوان الحالة <span className="text-red-500">*</span></label>
                <input
                  name="title"
                  value={form.title}
                  onChange={(e) => setField("title", e.target.value)}
                  onBlur={() => markTouched("title")}
                  onFocus={() => markTouched("title")}
                  className={`input-field ${errors.title && fieldTouched.title ? "border-red-500 focus:ring-red-500 focus:border-red-500" : ""}`}
                  placeholder="مثال: حملة تشهير تستهدف ناشطة"
                />
                {errors.title && fieldTouched.title && (
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.title}</p>
                )}
              </div>

              <div className="space-y-3">
                <label className="label-field">نوع العنف <span className="text-red-500">*</span></label>
                <select
                  name="violence_type"
                  value={form.violence_type}
                  onChange={(e) => setField("violence_type", e.target.value)}
                  onBlur={() => markTouched("violence_type")}
                  className={`select-field ${errors.violence_type && fieldTouched.violence_type ? "border-red-500 focus:ring-red-500 focus:border-red-500" : ""}`}
                >
                  <option value="">اختر النوع</option>
                  {VIOLENCE_TYPES.map((t) => (
                    <option key={t.key} value={t.key}>{t.ar}</option>
                  ))}
                </select>
                {errors.violence_type && fieldTouched.violence_type && (
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.violence_type}</p>
                )}
              </div>

              <div className="space-y-3">
                <label className="label-field">الشدة <span className="text-red-500">*</span></label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {SEVERITY.map((s) => {
                    const isSelected = form.severity === s.key;
                    return (
                      <button
                        key={s.key}
                        type="button"
                        onClick={() => setField("severity", s.key)}
                        className={`px-3 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${
                          isSelected
                            ? s.color + " border-cpcs-600 dark:border-cpcs-500 shadow-md"
                            : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:border-cpcs-600 dark:hover:border-cpcs-500"
                        }`}
                      >
                        {s.ar}
                      </button>
                    );
                  })}
                </div>
                {errors.severity && fieldTouched.severity && (
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.severity}</p>
                )}
              </div>

              <div className="space-y-3">
                <label className="label-field">وصف الحادثة <span className="text-red-500">*</span></label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={(e) => setField("description", e.target.value)}
                  onBlur={() => markTouched("description")}
                  onFocus={() => markTouched("description")}
                  rows={4}
                  className={`textarea-field ${errors.description && fieldTouched.description ? "border-red-500 focus:ring-red-500 focus:border-red-500" : ""}`}
                  placeholder="صف ما حدث دون الإفصاح عن هوية الضحية إلا عند الضرورة وبموافقتها."
                />
                {errors.description && fieldTouched.description && (
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.description}</p>
                )}
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  {form.description.trim().length} / 20 حرفاً كحد أدنى
                </p>
              </div>

              <div className="space-y-3">
                <label className="label-field">المنصة المصدر <span className="text-red-500">*</span></label>
                <select
                  name="source_platform"
                  value={form.source_platform}
                  onChange={(e) => setField("source_platform", e.target.value)}
                  onBlur={() => markTouched("source_platform")}
                  className={`select-field ${errors.source_platform && fieldTouched.source_platform ? "border-red-500 focus:ring-red-500 focus:border-red-500" : ""}`}
                >
                  <option value="">اختر المنصة</option>
                  {SOURCE_PLATFORMS.map((p) => (
                    <option key={p.key} value={p.key}>{p.ar}</option>
                  ))}
                </select>
                {errors.source_platform && fieldTouched.source_platform && (
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.source_platform}</p>
                )}
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={prevStep}
                  disabled={step === 0}
                  className="btn-ghost text-sm px-4 py-2"
                >
                  رجوع
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary text-sm px-6 py-2"
                >
                  التالي <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: Location */}
          {step === 1 && (
            <form className="space-y-6">
              <div className="space-y-3">
                <label className="label-field">المحافظة <span className="text-red-500">*</span></label>
                <select
                  name="governorate"
                  value={form.governorate}
                  onChange={(e) => setField("governorate", e.target.value)}
                  onBlur={() => markTouched("governorate")}
                  className={`select-field ${errors.governorate && fieldTouched.governorate ? "border-red-500 focus:ring-red-500 focus:border-red-500" : ""}`}
                >
                  <option value="">اختر المحافظة</option>
                  {GOVERNORATES.map((g) => (
                    <option key={g.key} value={g.key}>{g.ar}</option>
                  ))}
                </select>
                {errors.governorate && fieldTouched.governorate && (
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.governorate}</p>
                )}
              </div>

              <div className="space-y-3">
                <label className="label-field">المدينة <span className="text-red-500">*</span></label>
                <input
                  name="city"
                  value={form.city}
                  onChange={(e) => setField("city", e.target.value)}
                  onBlur={() => markTouched("city")}
                  className={`input-field ${errors.city && fieldTouched.city ? "border-red-500 focus:ring-red-500 focus:border-red-500" : ""}`}
                  placeholder="مثال: تعز"
                />
                {errors.city && fieldTouched.city && (
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.city}</p>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="label-field">الموقع على الخريطة <span className="text-red-500">*</span></label>
                  {form.latitude && form.longitude && (
                    <span className="text-xs text-cpcs-600 dark:text-cpcs-400 font-medium bg-cpcs-50 dark:bg-cpcs-900/20 px-2 py-1 rounded">
                      {form.latitude.toFixed(4)}, {form.longitude.toFixed(4)}
                    </span>
                  )}
                </div>
                <div className="space-y-2">
                  <MapLocationPicker
                    initialLat={form.latitude || 13.5779}
                    initialLng={form.longitude || 44.0209}
                    onLocationChange={(lat, lng) => {
                      setForm((prev) => ({ ...prev, latitude: lat, longitude: lng }));
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.location;
                        return next;
                      });
                    }}
                    height="320px"
                  />
                  {errors.location && (
                    <p className="text-xs text-red-600 dark:text-red-400">{errors.location}</p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleGeoLocation}
                    className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/20 transition-colors"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>تحديد موقعي تلقائياً</span>
                  </button>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    أو انقر على الخريطة لتحديد الموقع
                  </p>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="btn-ghost text-sm px-4 py-2"
                >
                  <ChevronRight className="w-4 h-4 mr-1" /> رجوع
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary text-sm px-6 py-2"
                >
                  التالي <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Privacy */}
          {step === 2 && (
            <div className="space-y-8">
              <div className="bg-cpcs-50 dark:bg-cpcs-900/20 p-6 rounded-xl border border-cpcs-100 dark:border-cpcs-900/30">
                <div className="flex items-start gap-4 mb-6">
                  <ShieldCheck className="w-6 h-6 text-cpcs-600 dark:text-cpcs-400 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold text-cpcs-800 dark:text-cpcs-300 mb-2">الخصوصية وحماية البيانات</h3>
                    <p className="text-sm text-cpcs-700 dark:text-cpcs-400 leading-relaxed">
                      نتعامل مع جميع البيانات بسرية تامة. لا تُنشر أي معلومات شخصية دون موافقة صريحة من الضحية. البيانات تُخزن بشكل منفصل ومقيدة الوصول (مسؤول النظام والمراجع فقط).
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      name="anonymized"
                      type="checkbox"
                      defaultChecked
                      checked={form.anonymized}
                      onChange={(e) => setField("anonymized", e.target.checked)}
                      className="w-5 h-5 text-cpcs-600 focus:ring-cpcs-500 border-gray-300 rounded"
                    />
                    <span className="text-gray-700 dark:text-gray-300 text-sm font-medium group-hover:text-cpcs-600 dark:group-hover:text-cpcs-400 transition-colors">
                      إخفاء هوية الضحية (مفعل افتراضياً)
                    </span>
                  </label>
                </div>
              </div>

              <div className="space-y-3">
                <label className="label-field">مرفقات / روابط (اختياري)</label>
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  افصل بين الروابط بفاصلة (لقطات شاشة، مستندات، إلخ)
                </p>
                <input
                  name="attachments"
                  value={form.attachments}
                  onChange={(e) => setField("attachments", e.target.value)}
                  className="input-field"
                  placeholder="روابط لقطات شاشة، مستندات..."
                />
              </div>

              <div className="space-y-3">
                <label className="label-field">تاريخ وقوع الحادثة</label>
                <input
                  name="incident_date"
                  type="datetime-local"
                  value={form.incident_date}
                  onChange={(e) => setField("incident_date", e.target.value)}
                  className="input-field"
                />
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="btn-ghost text-sm px-4 py-2"
                >
                  <ChevronRight className="w-4 h-4 mr-1" /> رجوع
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary text-sm px-6 py-2"
                >
                  مراجعة وإرسال <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Review */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">نوع العنف</p>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {VIOLENCE_TYPES.find((t) => t.key === form.violence_type)?.ar || form.violence_type}
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">الشدة</p>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {SEVERITY.find((s) => s.key === form.severity)?.ar || form.severity}
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">المنصة المصدر</p>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {SOURCE_PLATFORMS.find((p) => p.key === form.source_platform)?.ar || form.source_platform}
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">الموقع</p>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {form.city || "-"}، {form.governorate || "-"}
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold mb-2">وصف الحادثة</p>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  {form.description}
                </p>
              </div>

              <div className="bg-cpcs-50 dark:bg-cpcs-900/20 p-4 rounded-xl border border-cpcs-100 dark:border-cpcs-900/30">
                <p className="text-xs text-cpcs-700 dark:text-cpcs-300 uppercase font-semibold mb-2">إخفاء الهوية</p>
                <p className="text-sm text-cpcs-800 dark:text-cpcs-300">
                  {form.anonymized ? "مفعل - سيتم إخفاء هوية الضحية" : "غير مفعل"}
                </p>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={prevStep}
                  className="btn-ghost text-sm px-4 py-2"
                >
                  <ChevronRight className="w-4 h-4 mr-1" /> تعديل
                </button>
                <button
                  type="submit"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="w-full btn-primary py-3 text-sm font-bold"
                >
                  {submitting ? "جاري الإرسال..." : "إرسال البلاغ نهائياً"}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
