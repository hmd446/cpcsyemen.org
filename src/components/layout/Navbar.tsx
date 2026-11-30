"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "الرئيسية", en: "Home" },
  { href: "/monitoring", label: "المنصة الرقمية", en: "Platform" },
  { href: "/monitoring/map", label: "الخريطة التفاعلية", en: "Interactive Map" },
  { href: "/monitoring/report", label: "إبلاغ عن حالة", en: "Report Incident" },
  { href: "/about", label: "عن المركز", en: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-gray-200 dark:border-gray-700 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md">
      <div className="flex items-center justify-between h-16 px-4 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-2"
        >
          <div className="w-9 h-9 rounded-lg bg-cpcs-600 flex items-center justify-center shadow-lg shadow-cpcs-500/30">
            <span className="text-white font-bold text-lg">CPCS</span>
          </div>
          <div className="hidden md:block text-right">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white leading-tight">
              مركز دراسات السلام والمُناخ
            </h3>
            <p className="text-xs text-cpcs-600 font-medium">CPCS — Digital Monitoring Platform</p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-gray-600 dark:text-gray-300 hover:text-cpcs-600 dark:hover:text-cpcs-400 transition-colors ${
                pathname === link.href ? "text-cpcs-600 dark:text-cpcs-400" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/cms/login"
            className="bg-cpcs-600 hover:bg-cpcs-700 text-white px-5 py-2 rounded-xl font-medium transition shadow-md shadow-cpcs-500/20"
          >
            دخول المسؤول
          </Link>
        </div>

        <button
          className="md:hidden text-gray-600 dark:text-gray-300"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          <div className="px-4 py-4 space-y-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-3 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/cms/login"
              className="block px-4 py-3 bg-cpcs-600 text-white text-center rounded-xl font-medium"
            >
              دخول المسؤول
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
