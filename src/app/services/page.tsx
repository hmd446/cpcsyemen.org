import { getServices } from "@/lib/cms";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">خدماتنا</h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                نقدم حلولاً مبتكرة تعزز تمكين المجتمع، وتدعم الابتكار، وتخدم الاستدامة بخطوات عملية تخلي الأثر أكبر وأقوى.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-8 hover:shadow-lg transition group"
                >
                  <div className="w-14 h-14 rounded-xl bg-cpcs-50 dark:bg-cpcs-900/20 flex items-center justify-center text-cpcs-600 dark:text-cpcs-400 text-2xl mb-6 group-hover:scale-110 transition">
                    {service.icon ? (
                      // Render icon by name using a simple map
                      <span
                        style={{ fontSize: "1.5rem" }}
                        aria-hidden="true"
                      >
                        {service.icon === "Users" ? "👥" : service.icon === "FileText" ? "📄" : service.icon === "Lightbulb" ? "💡" : "⚙️"}
                      </span>
                    ) : (
                      "⚙️"
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {service.title_ar}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                    {service.description_ar}
                  </p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-cpcs-600 dark:text-cpcs-400 text-sm font-medium hover:underline"
                  >
                    قراءة المزيد →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
