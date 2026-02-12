"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";

type LoginFormData = {
  email: string;
  password: string;
  remember?: boolean;
};

export function LoginContent() {
  const [showPassword, setShowPassword] = useState(false);
  const [darkMode] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  const onSubmit = (data: LoginFormData) => {
    console.log("Login data:", data);
    router.push("/admin/dashboard");
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div
        className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-[#0F172A] dark:via-[#1E293B] dark:to-[#0F172A] flex items-center justify-center p-4"
        dir="rtl"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#1E3A8A]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F97316]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative w-full max-w-md">
          <Link href="/" className="flex items-center justify-center gap-3 mb-8">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-white text-lg"
              style={{
                background:
                  "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
                boxShadow: "var(--elevation-2)",
              }}
            >
              م
            </div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">
              مشتریار
            </h1>
          </Link>

          <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl p-8 border-2 border-slate-200 dark:border-slate-700">
            <div className="mb-8">
              <h2
                className="text-[2rem] font-black text-slate-900 dark:text-white mb-2"
                style={{ lineHeight: "1.2" }}
              >
                ورود به حساب
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-400 font-medium">
                به پلتفرم اتوماسیون بازاریابی خوش آمدید
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                  ایمیل
                </label>
                <div className="relative">
                  <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    placeholder="email@example.com"
                    {...register("email", {
                      required: "ایمیل الزامی است",
                      pattern: {
                        value:
                          /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "فرمت ایمیل صحیح نیست",
                      },
                    })}
                    className={`w-full pr-11 pl-4 py-3 rounded-lg border-2 ${
                      errors.email
                        ? "border-red-500 dark:border-red-500"
                        : "border-slate-200 dark:border-slate-600"
                    } bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 text-sm font-medium text-red-600 dark:text-red-400">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                  رمز عبور
                </label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    {...register("password", {
                      required: "رمز عبور الزامی است",
                      minLength: {
                        value: 8,
                        message: "رمز عبور باید حداقل 8 کاراکتر باشد",
                      },
                    })}
                    className={`w-full pr-11 pl-11 py-3 rounded-lg border-2 ${
                      errors.password
                        ? "border-red-500 dark:border-red-500"
                        : "border-slate-200 dark:border-slate-600"
                    } bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-sm font-medium text-red-600 dark:text-red-400">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("remember")}
                    className="w-4 h-4 rounded border-2 border-slate-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                  />
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    مرا به خاطر بسپار
                  </span>
                </label>
                <Link
                  href="/forgot-password"
                  className="text-sm font-bold text-[#1E3A8A] dark:text-[#3B82F6] hover:underline"
                >
                  فراموشی رمز عبور
                </Link>
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-base font-bold text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
                style={{
                  background:
                    "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
                }}
              >
                ورود به حساب
                <ArrowRight className="w-5 h-5 mr-2" />
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t-2 border-slate-200 dark:border-slate-700" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-white dark:bg-[#1E293B] px-4 text-slate-500 font-medium">
                    یا
                  </span>
                </div>
              </div>

              <div className="text-center">
                <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                  حساب کاربری ندارید؟{" "}
                  <Link
                    href="/signup"
                    className="font-bold text-[#F97316] hover:text-[#EA580C] transition-colors"
                  >
                    14 روز رایگان شروع کنید
                  </Link>
                </p>
              </div>
            </form>
          </div>

          <div className="text-center mt-6">
            <Link
              href="/"
              className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-[#1E3A8A] dark:hover:text-white transition-colors"
            >
              بازگشت به صفحه اصلی
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
