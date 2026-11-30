import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 mt-auto">
      <div className="px-4 py-8 md:px-12 md:py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-cpcs-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">CPCS</span>
              </div>
              <span className="text-sm font-bold text-gray-900 dark:text-white">مركز دراسات السلام والمُناخ</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-xs">
              منظمة مجتمع مدني يمنية غير ربحية تسعى إلى بناء السلام البيئي والمجتمعي والتنمية المستدامة في اليمن.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-4">الروابط السريعة</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-gray-600 dark:text-gray-400 hover:text-cpcs-600">الرئيسية</Link></li>
              <li><Link href="/monitoring" className="text-sm text-gray-600 dark:text-gray-400 hover:text-cpcs-600">المنصة الرقمية</Link></li>
              <li><Link href="/monitoring/map" className="text-sm text-gray-600 dark:text-gray-400 hover:text-cpcs-600">الخريطة التفاعلية</Link></li>
              <li><Link href="/monitoring/report" className="text-sm text-gray-600 dark:text-gray-400 hover:text-cpcs-600">إبلاغ عن حالة</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-4">تواصل معنا</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span className="w-5">📧</span> info@cpcsyemen.org
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span className="w-5">📞</span> +967733964679
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span className="w-5">📍</span> محافظة تعز – اليمن
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-4">تابعونا</h4>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-cpcs-600 hover:text-white transition">in</a>
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-cpcs-600 hover:text-white transition">f</a>
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-cpcs-600 hover:text-white transition">t</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-gray-200 dark:border-gray-700 pt-6 text-center text-xs text-gray-500 dark:text-gray-400">
          جميع الحقوق محفوظة © 2026 مركز دراسات السلام والمُناخ (CPCS) · منصة رقمية لرصد وتوثيق العنف الرقمي ضد النساء
        </div>
      </div>
    </footer>
  );
}
