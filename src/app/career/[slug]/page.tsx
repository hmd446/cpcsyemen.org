import { getCareer } from "@/lib/cms";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

export default async function CareerDetail({
  params,
}: {
  params: { slug: string };
}) {
  const career = await getCareer(params.slug);

  if (!career) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">الوظيفة غير موجودة</h2>
            <Link href="/cms/careers" className="text-cpcs-600 hover:underline mt-4 inline-block">
              العودة إلى قائمة الوظائف
            </Link>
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
        <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
          <div className="max-w-3xl mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row gap-6 mb-8">
              <div className="flex-1">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cpcs-500/20 text-cpcs-100 text-xs font-bold mb-4">
                  {career.employment_type}
                </span>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  {career.title_ar}
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  📍 {career.location_ar} · 📅 آخر موعد: {career.deadline}
                </p>
              </div>
              <div className="flex-1 text-right">
                <a
                  href={career.application_url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cpcs-600 hover:bg-cpcs-700 text-white px-6 py-3 rounded-xl font-semibold text-center transition shadow-md shadow-cpcs-600/20"
                >
                  التقديم على الوظيفة
                </a>
              </div>
            </div>
            <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 leading-relaxed">
              {career.description_ar}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
