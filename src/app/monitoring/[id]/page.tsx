import { getIncident } from "@/lib/cms";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const STATUS_LABELS: Record<string, string> = {
  pending: "قيد الانتظار",
  reviewed: "تحت المراجعة",
  verified: "موثق",
  resolved: "مغلق",
  archived: "مؤرشف",
};

export default async function IncidentDetail({
  params,
}: {
  params: { id: string };
}) {
  const incident = await getIncident(params.id);

  if (!incident) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">الحالة غير موجودة</h2>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="py-8 md:py-16">
          <div className="max-w-3xl mx-auto px-4 md:px-8">
            <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 p-6 md:p-10 shadow-lg">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    incident.status === "verified"
                      ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300"
                      : incident.status === "pending"
                      ? "bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300"
                      : "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                  }`}>
                    {STATUS_LABELS[incident.status] || incident.status}
                  </span>
                  <h1 className="text-2xl font-black text-gray-900 dark:text-white mt-2 mb-4">
                    {incident.title_ar}
                  </h1>
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                    <span>📅 {new Date(incident.incident_date).toLocaleDateString("ar-SA")}</span>
                    <span>•</span>
                    <span>📍 {incident.governorate}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono font-bold text-gray-900 dark:text-white">
                    {incident.case_number}
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-6 rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-100 dark:border-gray-700">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">وصف الحادثة</h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {incident.description_ar}
                  </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="block text-gray-500 dark:text-gray-400 text-xs uppercase mb-1">نوع العنف</span>
                    <span className="text-gray-900 dark:text-white">{incident.violence_type}</span>
                  </div>
                  <div>
                    <span className="block text-gray-500 dark:text-gray-400 text-xs uppercase mb-1">المنصة المصدر</span>
                    <span className="text-gray-900 dark:text-white">{incident.source_platform}</span>
                  </div>
                  <div>
                    <span className="block text-gray-500 dark:text-gray-400 text-xs uppercase mb-1">الشدة</span>
                    <span className="text-gray-900 dark:text-white">{incident.severity}</span>
                  </div>
                  <div>
                    <span className="block text-gray-500 dark:text-gray-400 text-xs uppercase mb-1">المدينة</span>
                    <span className="text-gray-900 dark:text-white">{incident.city}</span>
                  </div>
                </div>
                {incident.latitude && incident.longitude && (
                  <div className="mt-6 p-6 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800">
                    <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-3">الموقع على الخريطة</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                      {incident.latitude.toFixed(4)}, {incident.longitude.toFixed(4)}
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${incident.latitude},${incident.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cpcs-600 dark:text-cpcs-400 text-sm font-medium hover:underline flex items-center gap-2"
                    >
                      فتح في خرائط جوجل →
                    </a>
                  </div>
                )}
                {incident.notes && (
                  <div className="mt-6 p-6 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800">
                    <h4 className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-3">ملاحظات داخلية</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">{incident.notes}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
