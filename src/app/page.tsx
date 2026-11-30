import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative bg-cpcs-900 text-white overflow-hidden py-20 md:py-32">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/geometry.png')]"></div>
          <div className="relative max-w-7xl mx-auto px-4 md:px-8 text-right">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cpcs-500/20 border border-cpcs-500/30 text-cpcs-100 text-xs font-bold mb-6">
              <span className="relative flex h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
              منصة رقمية فعالة — مملوكة لمركز دراسات السلام والمُناخ
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              منصة رقمية لرصد وتوثيق<span className="text-cpcs-400"> العنف الرقمي ضد النساء</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
              نظام مترابط للرصد والتوثيق والتحليل، وقسم تفاعلي مدمج لعرض البيانات المتعلقة بالعنف الرقمي والعنف القائم على النوع الاجتماعي الموجه ضد النساء في اليمن، مع تطبيق مبادئ الخصوصية وإخفاء الهوية والأمن الرقمي.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:justify-end">
              <Link href="/monitoring/report" className="bg-cpcs-600 hover:bg-cpcs-700 text-white px-8 py-3.5 rounded-xl font-semibold text-lg transition shadow-lg shadow-cpcs-600/25">
                الإبلاغ عن حالة جديدة
              </Link>
              <Link href="/monitoring/map" className="border border-cpcs-400/30 hover:bg-cpcs-500/10 text-cpcs-100 px-8 py-3.5 rounded-xl font-semibold text-lg transition">
                عرض الخريطة التفاعلية
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 md:py-32 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">مميزات المنصة</h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                أدوات متكاملة للرصد والتوثيق والتحليل بإطار فني واحد يضمن حماية الخصوصية وأمن البيانات.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "إدخال وتوثيق الحالات",
                  desc: "نماذج لإدخال الحوادث وتوثيق المصادر وتصنيفها وفق الفئات والخصائص المحددة، مع إمكانية إرفاق الملاحظات والملفات وفق ضوابط الحماية.",
                  icon: "📝",
                },
                {
                  title: "التحليل وعرض البيانات",
                  desc: "واجهة عامة لتحليل البيانات وعرض الاتجاهات والأنماط، مع لوحات أو تقارير داخلية تفصل العرض الداخلي عن العرض العام.",
                  icon: "📊",
                },
                {
                  title: "الخريطة التفاعلية",
                  desc: "خريطة تفاعلية تظهر التوزيع الجغرافي للبيانات مع ملخصات إحصائية ورسوم بيانية مرتبطة بمصدر البيانات وتاريخ تحديثها.",
                  icon: "🗺️",
                },
              ].map((feature) => (
                <div key={feature.title} className="p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 hover:shadow-md transition">
                  <div className="text-2xl mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 md:py-32 bg-cpcs-50 dark:bg-gray-800/50">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { value: "30 يوماً", label: "المدة الزمنية للتنفيذ" },
                { value: "عربي/إنجليزي", label: "اللغات المدعومة" },
                { value: "متجاوب", label: "يعمل على الجوال والكمبيوتر" },
                { value: "آمن", label: "إخفاء الهوية وأمان البيانات" },
              ].map((stat) => (
                <div key={stat.label} className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-center">
                  <div className="text-2xl md:text-3xl font-bold text-cpcs-700 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-32">
          <div className="max-w-4xl mx-auto px-4 md:px-8">
            <div className="rounded-2xl bg-cpcs-900 p-8 md:p-12 text-white text-center shadow-2xl shadow-cpcs-900/20">
              <h2 className="text-3xl font-bold mb-4">هل تريد الإبلاغ عن حالة عنف رقمي؟</h2>
              <p className="text-gray-200 mb-8 max-w-lg mx-auto">
                يمكنك الإبلاغ سراً وآمناً عبر نموذج التوثيق، وسيتم التعامل مع بياناتك بسرية تامة وفقاً لسياسات الخصوصية المعتمدة.
              </p>
              <Link href="/monitoring/report" className="bg-cpcs-600 hover:bg-cpcs-500 text-white px-10 py-4 rounded-xl font-bold text-lg transition shadow-lg shadow-cpcs-600/30">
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
