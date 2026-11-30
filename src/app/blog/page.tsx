import { getPosts } from "@/lib/cms";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">الأخبار والمدونات</h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                تابع أحدث الأخبار والمدونات والتقارير من مركز دراسات السلام والمُناخ.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition"
                >
                  {post.featured_image ? (
                    <img
                      src={post.featured_image}
                      alt={post.title_ar}
                      className="w-full h-48 object-cover"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400">
                      📰
                    </div>
                  )}
                  <div className="p-6">
                    <span className="text-xs font-semibold text-cpcs-600 dark:text-cpcs-400 uppercase tracking-wider">
                      {post.category}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-3 mb-2">
                      {post.title_ar}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                      {post.excerpt_ar || ""}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-cpcs-600 dark:text-cpcs-400 text-sm font-medium hover:underline"
                    >
                      قراءة المزيد →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            {posts.length === 0 && (
              <div className="text-center text-gray-500 dark:text-gray-400 py-12">
                لا توجد مقالات بعد.
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
