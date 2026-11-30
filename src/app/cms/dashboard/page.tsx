export const dynamic = "force-dynamic";

import Link from "next/link";

export default function CMSDashboard() {
  const stats = [
    { label: "إجمالي الصفحات", value: "—", icon: "📄" },
    { label: "إجمالي المقالات", value: "—", icon: "📰" },
    { label: "إجمالي الخدمات", value: "—", icon: "🛎️" },
    { label: "إجمالي الوظائف", value: "—", icon: "💼" },
    { label: "إجمالي الوسائط", value: "—", icon: "🖼️" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">لوحة التحكم</h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            إدارة محتوى منصة الرصد والتوثيق الرقمي بسهولة تامة
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/monitoring" className="bg-cpcs-600 hover:bg-cpcs-700 text-white px-5 py-2.5 rounded-xl font-medium text-sm transition shadow-md shadow-cpcs-600/20">
            عرض الموقع العام
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 flex flex-col items-center gap-2">
            <span className="text-2xl">{s.icon}</span>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 text-center">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "إدارة الصفحات", href: "/cms/pages", icon: "📄", desc: "إنشاء وتعديل صفحات الموقع الثابتة" },
          { title: "إدارة المقالات", href: "/cms/posts", icon: "📰", desc: "نشر وإدارة المقالات والمدونات" },
          { title: "إدارة الخدمات", href: "/cms/services", icon: "🛎️", desc: "إدارة خدمات المركز وعروضه" },
          { title: "إدارة الوظائف", href: "/cms/careers", icon: "💼", desc: "نشر الوظائف وإدارة طلبات التوظيف" },
          { title: "إدارة الوسائط", href: "/cms/media", icon: "🖼️", desc: "رفع وإدارة الصور والملفات" },
          { title: "الإعدادات", href: "/cms/settings", icon: "⚙️", desc: "تخصيص مظهر ومعلومات الموقع" },
        ].map((item) => (
          <div
            key={item.title}
            className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition group cursor-pointer"
            onClick={() => (window.location.href = item.href)}
          >
            <div className="w-12 h-12 rounded-xl bg-cpcs-50 dark:bg-cpcs-900/20 flex items-center justify-center text-cpcs-600 dark:text-cpcs-400 text-xl group-hover:scale-110 transition">
              {item.icon}
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-4">{item.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
