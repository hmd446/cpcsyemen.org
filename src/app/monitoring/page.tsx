import { getIncidents } from "@/lib/cms";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const STATUS_LABELS: Record<string, { ar: string; color: string }> = {
  pending: { ar: "قيد الانتظار", color: "bg-amber-100 text-amber-800" },
  reviewed: { ar: "تحت المراجعة", color: "bg-blue-100 text-blue-800" },
  verified: { ar: "موثق", color: "bg-green-100 text-green-800" },
  resolved: { ar: "مغلق", color: "bg-gray-100 text-gray-800" },
  archived: { ar: "مؤرشف", color: "bg-slate-100 text-slate-800" },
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

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">لوحة التحكم العامة</h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
              عرض عام للحالات المسجلة في منصة الرصد والتوثيق الرقمي
            </p>
          </div>
          <div className="flex gap-2">
            <a
              href="/monitoring/report"
              className="bg-cpcs-600 hover:bg-cpcs-700 text-white px-5 py-2.5 rounded-xl font-medium text-sm transition shadow-md shadow-cpcs-600/20"
            >
              إضافة حالة جديدة
            </a>
            <a
              href="/monitoring/map"
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-5 py-2.5 rounded-xl font-medium text-sm transition"
            >
              الخريطة التفاعلية
            </a>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard title="إجمالي الحالات" value={total} color="bg-blue-500" icon="📋" />
          <StatCard title="قيد الانتظار" value={pending} color="bg-amber-500" icon="⏳" />
          <StatCard title="تحت المراجعة" value={reviewed} color="bg-blue-400" icon="🔍" />
          <StatCard title="موثق / مغلق" value={verified + resolved} color="bg-green-500" icon="✅" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent incidents table */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">أحدث الحالات المسجلة</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-700/50">
                    <tr>
                      <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300">رقم الحالة</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300">العنوان</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300">النوع</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300">الموقع</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300">الحالة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {incidents.slice(0, 10).map((inc) => (
                      <tr key={inc.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                        <td className="px-4 py-3 text-gray-900 dark:text-white font-medium">
                          <a href={`/monitoring/${inc.id}`} className="hover:underline text-cpcs-600 dark:hover:text-cpcs-400">
                            {inc.case_number}
                          </a>
                        </td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300 max-w-[200px] truncate">
                          <a href={`/monitoring/${inc.id}`} className="hover:underline text-cpcs-600 dark:hover:text-cpcs-400">
                            {inc.title_ar}
                          </a>
                        </td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                          {TYPE_LABELS[inc.violence_type] || inc.violence_type}
                        </td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                          {inc.governorate}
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
                        <td colSpan={5} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                          لا توجد حالات مسجلة بعد.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              {incidents.length > 10 && (
                <div className="px-6 py-3 text-right text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
                  عرض أول 10 حالات من {incidents.length} حالة
                </div>
              )}
            </div>
          </div>

          {/* Quick info */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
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
                  <p className="text-xs text-gray-500 dark:text-gray-500">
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

function StatCard({ title, value, color, icon }: { title: string; value: number; color: string; icon: string }) {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 flex items-center gap-4`}>
      <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center text-white text-lg`}>
        {icon}
      </div>
      <div>
        <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold">{title}</div>
        <div className="text-2xl font-bold text-gray-900 dark:text-white">{value}</div>
      </div>
    </div>
  );
}
