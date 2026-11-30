"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Shield, Globe, Languages, Sun, Moon, ChevronRight } from "lucide-react";

const links = [
  { href: "/", label: "الرئيسية", en: "Home" },
  { href: "/about", label: "عن المركز", en: "About" },
  { href: "/services", label: "خدماتنا", en: "Services" },
  { href: "/projects", label: "مشاريعنا", en: "Projects" },
  { href: "/monitoring", label: "المنصة الرقمية", en: "Monitoring Platform" },
  { href: "/monitoring/report", label: "إبلاغ عن حالة", en: "Report Incident" },
  { href: "/monitoring/map", label: "الخريطة التفاعلية", en: "Interactive Map" },
  { href: "/blog", label: "المدونة", en: "Blog" },
  { href: "/career", label: "الوظائف", en: "Careers" },
  { href: "/contact", label: "تواصل معنا", en: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState("ar");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("cpcs-theme");
    if (saved === "dark") setDark(true);
    else if (saved === "light") setDark(false);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("cpcs-theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg">
        <div className="container-custom flex items-center justify-between h-16">
          <Link
            href="/"
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-cpcs-600 flex items-center justify-center shadow-lg shadow-cpcs-600/30 group-hover:shadow-cpcs-600/50 transition-shadow">
              <span className="text-white font-black text-lg tracking-tighter">CPCS</span>
            </div>
            <div className="hidden md:block text-right">
              <h3 className="text-base font-black text-gray-900 dark:text-white leading-tight">
                مركز دراسات السلام والمُناخ
              </h3>
              <p className="text-[10px] text-cpcs-600 dark:text-cpcs-400 font-semibold uppercase tracking-widest">
                CPCS — Digital Monitoring Platform
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1 text-sm font-medium">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2.5 rounded-xl text-gray-600 dark:text-gray-300 hover:text-cpcs-600 dark:hover:text-cpcs-400 transition-colors ${
                  pathname === link.href
                    ? "bg-cpcs-600 text-white shadow-lg shadow-cpcs-600/25"
                    : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="تغيير المظهر"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
              className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="تغيير اللغة"
            >
              <Globe className="w-4 h-4" />
              <span className="ml-1">{lang === "ar" ? "English" : "العربية"}</span>
            </button>
            <Link
              href="/cms/login"
              className="bg-cpcs-600 hover:bg-cpcs-700 text-white px-5 py-2.5 rounded-xl font-semibold transition shadow-md shadow-cpcs-600/20"
            >
              <Shield className="w-4 h-4 mr-2" />
              دخول المسؤول
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-gray-600 dark:text-gray-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
            <div className="px-6 py-6 space-y-4">
              <div className="flex items-center justify-between mb-4 pt-2 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                    {lang === "ar" ? "English" : "العربية"}
                  </span>
                </div>
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
                    pathname === link.href ? "bg-cpcs-600 text-white" : ""
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                <Link
                  href="/cms/login"
                  className="block text-center bg-cpcs-600 hover:bg-cpcs-700 text-white px-5 py-3 rounded-xl font-semibold transition shadow-md shadow-cpcs-600/20"
                >
                  دخول المسؤول
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

export function Footer() {
  const partners = [
    { name: "منظمة طوّر مجتمعك", url: "http://iysoyemen.org/", img: "/images/partners/partner1.png" },
    { name: "ymnt", url: "https://ymnt.org/", img: "/images/partners/partner2.png" },
    { name: "مؤسسة مدني للتنمية", url: "https://www.madani-ye.org/", img: "/images/partners/partner3.png" },
    { name: "مؤسسة فريدريش ايبرت - مكتب اليمن", url: "https://yemen.fes.de/arabic-information.html", img: "/images/partners/partner4.png" },
    { name: "مبادرة نون النسوة", url: "https://www.facebook.com/share/1CXkjdUYQ8/", img: "/images/partners/partner5.png" },
  ];

  return (
    <footer className="border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 mt-auto">
      <div className="container-custom py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-cpcs-600 flex items-center justify-center">
                <span className="text-white font-black text-lg tracking-tighter">CPCS</span>
              </div>
              <div className="text-right hidden md:block">
                <h3 className="text-base font-bold text-gray-900 dark:text-white leading-tight">
                  مركز دراسات السلام والمُناخ
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  منظمة مجتمع مدني يمنية غير ربحية
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-xs">
              منظمة مجتمع مدني يمنية غير ربحية تسعى إلى بناء السلام البيئي والمجتمعي والتنمية المستدامة في اليمن، من خلال تعزيز المرونة وتقليل الهشاشة والحد من مخاطر الكوارث والنزاعات المجتمعية الناتجة عن آثار تغير المُناخ.
            </p>
            <div className="flex gap-4 mt-6">
              {[{ name: "Facebook", url: "https://facebook.com/cpcsyemen", icon: "f" }, { name: "X", url: "https://twitter.com/cpcsyemen", icon: "X" }, { name: "LinkedIn", url: "https://linkedin.com/company/cpcsyemen", icon: "in" }, { name: "Telegram", url: "https://t.me/cpcsyemen", icon: "t" }, { name: "WhatsApp", url: "https://wa.me/967733964679", icon: "📱" }].map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-cpcs-600 hover:text-white transition-all">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-gray-400">
              الروابط السريعة
            </h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-600 dark:text-gray-400 hover:text-cpcs-600 dark:hover:text-cpcs-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-gray-400">
              تواصل معنا
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                <span className="w-5 text-cpcs-600">📧</span>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">البريد الإلكتروني</p>
                  <p className="text-[12px]">info@cpcsyemen.org</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                <span className="w-5 text-cpcs-600">📞</span>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">الهاتف</p>
                  <p className="text-[12px]">+967733964679</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                <span className="w-5 text-cpcs-600">📍</span>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">المقر</p>
                  <p className="text-[12px]">محافظة تعز – اليمن</p>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-gray-400">
              شركاؤنا
            </h4>
            <div className="space-y-3">
              {partners.map((p) => (
                <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="block">
                  <img src={p.img} alt={p.name} className="h-8 w-auto grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-gray-200 dark:border-gray-700 pt-8 text-center text-xs text-gray-500 dark:text-gray-400">
          جميع الحقوق محفوظة © 2026 مركز دراسات السلام والمُناخ (CPCS) · منصة رقمية لرصد وتوثيق العنف الرقمي ضد النساء
        </div>
      </div>
    </footer>
  );
}
