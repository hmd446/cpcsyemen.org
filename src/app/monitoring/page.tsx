import { getIncidents } from "@/lib/cms";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StatCard } from "@/components/ui/stat-card";
import { BarChart3, Users, FileText, ShieldCheck, MapPin, Clock } from "lucide-react";
import Link from "next/link";

const STATUS_LABELS: Record<string, { ar: string; color: string }> = {
  pending: { ar: "قيد الانتظار", color: "bg-amber-100 text-amber-800 border-amber-200" },
  reviewed: { ar: "تحت المراجعة", color: "bg-blue-100 text-blue-800 border-blue-200" },
  verified: { ar: "موثق", color: "bg-green-100 text-green-800 border-green-200" },
  resolved: { ar: "مغلق", color: "bg-gray-100 text-gray-800 border-gray-200" },
  archived: { ar: "مؤرشف", color: "bg-slate-100 text-slate-800 border-slate-200" },
};

const TYPE_LABELS: Record<string, string> = {
  hate_speech: "خطاب الكراهية",
  harassment: "التحرش / المطاردة",
  doxxing: "نشر بيانات شخصية",
  threats: "التهديد والابتزاز",
  defamation: "التشهير والافتراء",
  incitement: "التحريض على العنف",
  non_consensual_images: "نشر صور بدون consent",
  impersonation: "انتحال الشخصية",
  other: "أخرى",
};

export default async function MonitoringPage() {
  const incidents = await getIncidents();
  const total = incidents.length;
  const pending = incidents.filter((i) => i.status === "pending").length;
  const reviewed = incidents.filter((i) => i.status === "reviewed").length;
  const verified = incidents.filter((i) => i.status === "verified").length;
  const resolved = incidents.filter((i) => i.status === "resolved").length;

  const byType = incidents.reduce((acc, inc) => {
    acc[inc.violence_type] = (acc[inc.violence_type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topType = Object.entries(byType).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white">لوحة التحكم العامة</h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
              عرض عام للحالات المسجلة في منصة الرصد والتوثيق الرقمي
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/monitoring/report"
              className="btn-primary px-6 py-3"
            >
              <FileText className="w-4 h-4 mr-2" />
              إضافة حالة جديدة
            </Link>
            <Link
              href="/monitoring/map"
              className="btn-outline px-6 py-3"
            >
              <MapPin className="w-4 h-4 mr-2" />
              الخريطة التفاعلية
            </Link>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          <StatCard
            title="إجمالي الحالات"
            value={total}
            icon={<FileText className="w-5 h-5" />}
            color="cpcs"
          />
          <StatCard
            title="قيد الانتظار"
            value={pending}
            change={pending > 0 ? "+12%" : undefined}
            changeType="neutral"
            icon={<Clock className="w-5 h-5" />}
            color="amber"
          />
          <StatCard
            title="تحت المراجعة"
            value={reviewed}
            icon={<ShieldCheck className="w-5 h-5" />}
            color="blue"
          />
          <StatCard
            title="موثق / مغلق"
            value={verified + resolved}
            icon={<Users className="w-5 h-5" />}
            color="green"
          />
          <StatCard
            title="أكثر نوع تكراراً"
            value={topType ? TYPE_LABELS[topType[0]] || topType[0] : "—"}
            icon={<BarChart3 className="w-5 h-5" />}
            color="blue"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent incidents table */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">أحدث الحالات المسجلة</h3>
                <Link href="/monitoring" className="text-sm text-cpcs-600 dark:text-cpcs-400 hover:underline font-medium">
                  عرض جميع الحالات →
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-700/50">
                    <tr>
                      <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300">رقم الحالة</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300">العنوان</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300">النوع</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300">الموقع</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300">الشدة</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300">الحالة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {incidents.slice(0, 8).map((inc) => (
                      <tr key={inc.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                        <td className="px-4 py-3 text-gray-900 dark:text-white font-medium">
                          <Link href={`/monitoring/${inc.id}`} className="hover:underline text-cpcs-600 dark:hover:text-cpcs-400">
                            {inc.case_number}
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300 max-w-[200px] truncate">
                          {inc.title_ar}
                        </td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                          {TYPE_LABELS[inc.violence_type] || inc.violence_type}
                        </td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                          {inc.governorate}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs font-semibold px-2 py-1 rounded ${
                            inc.severity === "critical"
                              ? "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300"
                              : inc.severity === "high"
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300"
                              : inc.severity === "medium"
                              ? "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
                              : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                          }`}>
                            {inc.severity || "—"}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_LABELS[inc.status]?.color || "bg-gray-100 text-gray-800"}`}>
                            {STATUS_LABELS[inc.status]?.ar || inc.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {incidents.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                          لا توجد حالات مسجلة بعد.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Quick info */}
          <div className="lg:col-span-1">
            <div className="card p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">معلومات المنصة</h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">إجمالي الحالات</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">قيد الانتظار للمراجعة</span>
                  <span className="font-semibold text-amber-600 dark:text-amber-400">{pending}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">الحالات الموثقة</span>
                  <span className="font-semibold text-green-600 dark:text-green-400">{verified}</span>
                </div>
                <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    البيانات تُحدّث تلقائياً من خلال نظام الرصد.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
