import { getPage } from "@/lib/cms";
import { getSettings } from "@/lib/cms";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default async function AboutPage() {
  const [page, settings] = await Promise.all([getPage("about"), getSettings()]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 md:px-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-right">
              {page?.title_ar || "عن المركز"}
            </h1>
            <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 leading-relaxed">
              {page?.content_ar || "<p>محتوى غير متاح.</p>"}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
