"use client";

export const dynamic = "force-dynamic";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut, Shield, Users, FileText, BarChart3, Image, Settings, Landmark } from "lucide-react";

const navItems = [
  { href: "/cms/dashboard", label: "لوحة التحكم", icon: BarChart3 },
  { href: "/cms/pages", label: "الصفحات", icon: FileText },
  { href: "/cms/posts", label: "المقالات", icon: FileText },
  { href: "/cms/services", label: "الخدمات", icon: Landmark },
  { href: "/cms/careers", label: "الوظائف", icon: Users },
  { href: "/cms/media", label: "الوسائط", icon: Image },
  { href: "/cms/settings", label: "الإعدادات", icon: Settings },
];

export default function CMSLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ${
        collapsed ? "-translate-x-full" : "translate-x-0"
      }`}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-cpcs-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">CPCS</span>
            </div>
            <span className="font-bold text-gray-900 dark:text-white text-sm hidden md:block">نظام الإدارة</span>
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="md:hidden p-1 text-gray-500 hover:text-cpcs-600"
          >
            <Shield className="w-5 h-5" />
          </button>
        </div>
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  pathname === item.href
                    ? "bg-cpcs-600 text-white"
                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={() => {
              document.cookie = "cpcs_cms_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0";
              window.location.href = "/cms/login";
            }}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition"
          >
            <LogOut className="w-4 h-4" />
            تسجيل الخروج
          </button>
        </div>
      </aside>

      <div className={`md:pl-64 ${collapsed ? "md:pl-0" : ""}`}>
        <header className="sticky top-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
          <h1 className="text-lg font-bold text-gray-900 dark:text-white">
            {pathname === "/cms/dashboard"
              ? "لوحة التحكم"
              : pathname === "/cms/pages"
              ? "إدارة الصفحات"
              : pathname === "/cms/posts"
              ? "إدارة المقالات"
              : pathname === "/cms/services"
              ? "إدارة الخدمات"
              : pathname === "/cms/careers"
              ? "إدارة الوظائف"
              : pathname === "/cms/media"
              ? "إدارة الوسائط"
              : pathname === "/cms/settings"
              ? "الإعدادات"
              : "النظام"}
          </h1>
        </header>
        <main className="px-6 py-8">{children}</main>
      </div>
    </div>
  );
}
