"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const formData = new FormData(e.target as HTMLFormElement);
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    try {
      const res = await fetch("/api/cms/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "اسم المستخدم أو كلمة المرور غير صحيحة");
      }

      const data = await res.json();
      // Set session cookie from response
      const setCookie = res.headers.get("set-cookie");
      if (setCookie) {
        document.cookie = setCookie.split(",")[0];
      }

      window.location.href = "/cms/dashboard";
    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ غير متوقع");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <Navbar />
      <div className="w-full max-w-md px-4 py-12">
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-8 md:p-12 shadow-xl">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-lg bg-cpcs-600 flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
              CPCS
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">تسجيل الدخول — مسؤول النظام</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              منصة الرصد والتوثيق الرقمي للعنف الرقمي ضد النساء
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                اسم المستخدم
              </label>
              <input
                name="username"
                type="text"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
                placeholder="admin"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                كلمة المرور
              </label>
              <input
                name="password"
                type="password"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cpcs-500 focus:border-cpcs-500 outline-none transition"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-cpcs-600 hover:bg-cpcs-700 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition shadow-lg shadow-cpcs-600/20"
            >
              {submitting ? "جاري الدخول..." : "تسجيل الدخول"}
            </button>
          </form>
          <p className="mt-6 text-center text-xs text-gray-500 dark:text-gray-500">
            حساب تجريبي: admin / Admin123!
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
