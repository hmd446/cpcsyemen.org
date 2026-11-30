import { getPage } from "@/lib/cms";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default async function ContactPage() {
  const page = await getPage("contact");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">تواصل معنا</h2>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                  {page?.content_ar || "لا تتردد في التواصل معنا.."}
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-cpcs-100 dark:bg-cpcs-900/30 flex items-center justify-center text-cpcs-600 dark:text-cpcs-400">
                      📧
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">البريد الإلكتروني</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">info@cpcsyemen.org</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-cpcs-100 dark:bg-cpcs-900/30 flex items-center justify-center text-cpcs-600 dark:text-cpcs-400">
                      📞
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">الهاتف</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">+967733964679</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-cpcs-100 dark:bg-cpcs-900/30 flex items-center justify-center text-cpcs-600 dark:text-cpcs-400">
                      📍
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">المقر</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">محافظة تعز – اليمن</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">أرسل لنا رسالة</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      الاسم الكامل
                    </label>
                    <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      البريد الإلكتروني
                    </label>
                    <input type="email" className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      الرسالة
                    </label>
                    <textarea rows={5} className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 outline-none" />
                  </div>
                  <button type="submit" className="w-full bg-cpcs-600 hover:bg-cpcs-700 text-white font-semibold py-3 rounded-xl transition">
                    إرسال الرسالة
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
