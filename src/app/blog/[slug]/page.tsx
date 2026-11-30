import { getPost } from "@/lib/cms";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

export default async function BlogDetail({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPost(params.slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">المقال غير موجود</h2>
            <Link href="/blog" className="text-cpcs-600 hover:underline mt-4 inline-block">
              العودة إلى المدونة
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
            {post.featured_image && (
              <img
                src={post.featured_image}
                alt={post.title_ar}
                className="w-full h-64 object-cover rounded-2xl mb-8"
              />
            )}
            <span className="text-xs font-semibold text-cpcs-600 dark:text-cpcs-400 uppercase tracking-wider mb-4 inline-block">
              {post.category}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              {post.title_ar}
            </h1>
            <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 leading-relaxed">
              {post.content_ar}
            </div>
            <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <Link href="/blog" className="text-cpcs-600 hover:underline text-sm font-medium">
                ← العودة إلى المدونة
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
