import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const features = [
  {
    icon: "📝",
    title_ar: "إدخال وتوثيق الحالات",
    title_en: "Incident Entry & Documentation",
    desc_ar: "نماذج لإدخال الحوادث وتوثيق المصادر وتصنيفها وفق الفئات والخصائص المحددة، مع إمكانية إرفاق الملاحظات والملفات وفق ضوابط الحماية.",
    desc_en: "Forms to enter incidents, document sources, and classify them according to defined categories and characteristics, with the ability to attach notes and files under protection controls.",
  },
  {
    icon: "📊",
    title_ar: "التحليل وعرض البيانات",
    title_en: "Data Analysis & Visualization",
    desc_ar: "واجهة عامة لتحليل البيانات وعرض الاتجاهات والأنماط، مع لوحات أو تقارير داخلية تفصل العرض الداخلي عن العرض العام.",
    desc_en: "Public interface for data analysis and trend visualization, with internal dashboards separating internal from public views.",
  },
  {
    icon: "🗺️",
    title_ar: "الخريطة التفاعلية",
    title_en: "Interactive Map",
    desc_ar: "خريطة تفاعلية تظهر التوزيع الجغرافي للبيانات مع ملخصات إحصائية ورسوم بيانية مرتبطة بمصدر البيانات وتاريخ تحديثها.",
    desc_en: "Interactive map showing geographic distribution of data with statistical summaries and charts linked to data source and update date.",
  },
  {
    icon: "🔐",
    title_ar: "الخصوصية والأمن الرقمي",
    title_en: "Privacy & Digital Security",
    desc_ar: "تطبيق مبادئ الخصوصية وإخفاء الهوية والأمن الرقمي مع إدارة صلاحيات متعددة لحماية البيانات الحساسة.",
    desc_en: "Applying principles of privacy, anonymity, and digital security with multi-level permission management to protect sensitive data.",
  },
  {
    icon: "🌐",
    title_ar: "واجهة متجاوبة ثنائية اللغة",
    title_en: "Responsive Bilingual Interface",
    desc_ar: "واجهة خفيفة وسهلة باللغتين العربية والإنجليزية تعمل على أجهزة الكمبيوتر والهواتف المحمولة حتى في ظروف الاتصال الضعيف.",
    desc_en: "Light, simple Arabic/English interface working on computers and mobile phones even under weak internet conditions.",
  },
  {
    icon: "📋",
    title_ar: "إدارة الصلاحيات والمستخدمين",
    title_en: "User & Permission Management",
    desc_ar: "لوحة تحكم لإدارة المستخدمين وصلاحيات متعددة: مسؤول النظام، مدخل البيانات، المراجع، والمشاهد.",
    desc_en: "Control panel for user management with multiple roles: system administrator, data entry, reviewer, and viewer.",
  },
];

const stats = [
  { value: "30 يوماً", label_ar: "المدة الزمنية للتنفيذ", label_en: "Implementation Duration" },
  { value: "عربي/إنجليزي", label_ar: "اللغات المدعومة", label_en: "Supported Languages" },
  { value: "متجاوب", label_ar: "يعمل على الجوال والكمبيوتر", label_en: "Mobile & Desktop Ready" },
  { value: "آمن", label_ar: "إخفاء الهوية وأمان البيانات", label_en: "Anonymity & Data Security" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 lg:py-32">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-cpcs-600/10 rounded-full blur-[120px] -mt-32"></div>
            <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[700px] h-[700px] bg-cpcs-600/5 rounded-full blur-[120px] -mb-32"></div>
          </div>
          <div className="container-custom relative z-10 text-right">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cpcs-500/10 border border-cpcs-500/20 text-cpcs-600 text-xs font-bold mb-8">
              <span className="relative flex h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
              منصة رقمية فعالة — مملوكة لمركز دراسات السلام والمُناخ
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 dark:text-white leading-[1.1] mb-8 text-balance">
              منصة رقمية لرصد وتوثيق<span className="text-cpcs-600 italic"> العنف الرقمي ضد النساء</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl leading-relaxed">
              نظام مترابط للرصد والتوثيق والتحليل، وقسم تفاعلي مدمج لعرض البيانات المتعلقة بالعنف الرقمي والعنف القائم على النوع الاجتماعي الموجه ضد النساء في اليمن، مع تطبيق مبادئ الخصوصية وإخفاء الهوية والأمن الرقمي.
            </p>
            <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
              <Link href="/monitoring/report" className="btn-primary text-lg px-8 py-4">
                الإبلاغ عن حالة جديدة
              </Link>
              <Link href="/monitoring/map" className="btn-outline text-lg px-8 py-4">
                عرض الخريطة التفاعلية
              </Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-white dark:bg-gray-800 border-y border-gray-100 dark:border-gray-800">
          <div className="container-custom py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label_ar} className="p-6 rounded-2xl border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50 text-center">
                  <div className="text-2xl lg:text-3xl font-black text-cpcs-700 dark:text-cpcs-400 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label_ar}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="section">
          <div className="container-custom">
            <div className="section-heading">
              <h2>مميزات المنصة</h2>
              <p>أدوات متكاملة للرصد والتوثيق والتحليل بإطار فني واحد يضمن حماية الخصوصية وأمن البيانات.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {features.map((f) => (
                <div key={f.title_ar} className="card card-hover p-8 h-full">
                  <div className="w-14 h-14 rounded-2xl bg-cpcs-50 dark:bg-cpcs-900/20 flex items-center justify-center text-cpcs-600 dark:text-cpcs-400 text-2xl mb-6 group-hover:scale-110 transition-transform">
                    {f.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{f.title_ar}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{f.desc_ar}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section bg-cpcs-600">
          <div className="container-custom">
            <div className="rounded-3xl bg-cpcs-700 p-8 lg:p-16 text-white text-center shadow-2xl shadow-cpcs-700/40 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cpcs-500/50 to-transparent"></div>
              <h2 className="text-3xl lg:text-4xl font-black mb-6">هل تريد الإبلاغ عن حالة عنف رقمي؟</h2>
              <p className="text-cpcs-100/90 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
                يمكنك الإبلاغ سراً وآمناً عبر نموذج التوثيق، وسيتم التعامل مع بياناتك بسرية تامة وفقاً لسياسات الخصوصية المعتمدة.
              </p>
              <Link href="/monitoring/report" className="bg-white text-cpcs-700 hover:bg-gray-100 text-white font-black px-10 py-4 rounded-xl transition shadow-lg shadow-black/20">
                ابدأ الإبلاغ الآن
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
