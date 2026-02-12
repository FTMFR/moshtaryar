import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white flex flex-col items-center justify-center px-4" dir="rtl">
      <h1 className="text-6xl font-black text-[#1E3A8A] dark:text-[#3B82F6] mb-4">۴۰۴</h1>
      <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">صفحه‌ای که دنبالش می‌گردید پیدا نشد.</p>
      <Link
        href="/"
        className="px-6 py-3 bg-[#1E3A8A] dark:bg-[#3B82F6] text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
      >
        بازگشت به صفحه اصلی
      </Link>
    </div>
  );
}
