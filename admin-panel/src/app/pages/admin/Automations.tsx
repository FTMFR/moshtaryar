import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  Play,
  Users,
  ShoppingBag,
  ClipboardList,
  UserCheck,
  Cake,
  Bell,
  ShoppingCart,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AUTOMATIONS_LIST } from "../../config/automations";

const ICONS: Record<string, LucideIcon> = {
  "club-membership": Users,
  "order-registration": ShoppingBag,
  "survey-participation": ClipboardList,
  "profile-completion": UserCheck,
  "birthday-anniversary": Cake,
  "credit-reminder": Bell,
  "abandoned-cart": ShoppingCart,
};

export default function Automations() {
  const navigate = useNavigate();

  return (
    <>
      {/* Breadcrumb + Training video */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <nav className="flex items-center gap-2 text-sm">
          <button
            type="button"
            onClick={() => navigate("/admin/dashboard")}
            className="text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 font-medium transition-colors"
          >
            داشبورد
          </button>
          <ChevronLeft className="w-4 h-4 text-slate-400 dark:text-slate-500 rotate-180" aria-hidden />
          <span className="font-bold text-slate-900 dark:text-slate-50">
            روندهای خودکار
          </span>
        </nav>
        <button
          type="button"
          className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
        >
          <Play className="w-4 h-4" />
          ویدیو آموزشی
        </button>
      </div>

      {/* Title + Intro */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-50 mb-3">
          روندهای خودکار
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
          شما میتوانید به صورت اتوماتیک، در ازای هر رویداد ( شرکت در نظرسنجی، اولین ورود مشتری، ... ) که از طرف مشتریان در تعامل با کسب‌وکار اتفاق می‌افتد، برای مشتریان امتیاز، اعتبار هدیه و پیامک اختصاص دهید.
        </p>
      </div>

      {/* Automation cards */}
      <div className="space-y-4">
        {AUTOMATIONS_LIST.map((item) => {
          const Icon = ICONS[item.slug] ?? Users;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(`/admin/automations/${item.slug}`)}
              className="w-full text-right flex items-center gap-4 p-5 sm:p-6 bg-white dark:bg-slate-600 border-2 border-slate-200 dark:border-slate-500 rounded-xl shadow-sm hover:shadow-md hover:border-violet-200 dark:hover:border-violet-500/50 transition-all duration-300 ease-out"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  {item.tag && (
                    <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 rounded-full text-xs font-bold">
                      {item.tag}
                    </span>
                  )}
                  <h2 className="font-bold text-slate-900 dark:text-slate-50 text-base sm:text-lg">
                    {item.title}
                  </h2>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-900/40 flex items-center justify-center text-violet-600 dark:text-violet-400">
                  <Icon className="w-6 h-6" />
                </div>
                <ChevronLeft
                  className="w-5 h-5 text-violet-500 dark:text-violet-400 rotate-180"
                  aria-hidden
                />
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
}
