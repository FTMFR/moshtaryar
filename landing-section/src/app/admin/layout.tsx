"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/admin/dashboard", label: "داشبورد" },
  { href: "/admin/campaigns", label: "کمپین‌ها" },
  { href: "/admin/customers", label: "مشتریان" },
  { href: "/admin/automations", label: "اتوماسیون‌ها" },
  { href: "/admin/analytics", label: "تحلیل‌ها" },
  { href: "/admin/settings", label: "تنظیمات" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white transition-colors" dir="rtl">
      <aside className="fixed right-0 top-0 z-40 h-screen w-64 border-l border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1E293B]">
        <div className="flex h-14 items-center gap-2 border-b border-slate-200 dark:border-slate-700 px-4">
          <Link
            href="/"
            className="font-black text-[#1E3A8A] dark:text-[#3B82F6] hover:underline"
          >
            مشتریار
          </Link>
          <span className="text-xs text-slate-500">پنل ادمین</span>
        </div>
        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                pathname === item.href
                  ? "bg-[#1E3A8A] text-white dark:bg-[#3B82F6]"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-4 right-4 left-4">
          <Link
            href="/"
            className="block rounded-lg px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 text-center"
          >
            بازگشت به سایت
          </Link>
        </div>
      </aside>
      <main className="mr-64 min-h-screen p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
