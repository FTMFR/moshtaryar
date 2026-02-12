"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import {
  CheckCircle2,
  User,
  Building2,
  CreditCard,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

type SignupFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  businessName: string;
  industry: string;
  customerCount: string;
  website?: string;
  plan: string;
};

export function SignupContent() {
  const [currentStep, setCurrentStep] = useState(1);
  const [darkMode] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm<SignupFormData>({
    defaultValues: {
      plan: "pro",
    },
  });

  const steps = [
    { number: 1, title: "اطلاعات شخصی", icon: User },
    { number: 2, title: "اطلاعات کسب‌وکار", icon: Building2 },
    { number: 3, title: "انتخاب پلن", icon: CreditCard },
  ];

  const handleNext = async () => {
    let fieldsToValidate: (keyof SignupFormData)[] = [];

    if (currentStep === 1) {
      fieldsToValidate = [
        "firstName",
        "lastName",
        "email",
        "phone",
        "password",
      ];
    } else if (currentStep === 2) {
      fieldsToValidate = ["businessName", "industry", "customerCount"];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid && currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const onSubmit = (data: SignupFormData) => {
    console.log("Signup data:", data);
    router.push("/admin/dashboard");
  };

  const plans = [
    {
      id: "starter",
      name: "استارتر",
      price: "۴۹۰,۰۰۰",
      features: ["تا ۱,۰۰۰ مشتری", "۵ کمپین فعال", "پشتیبانی ایمیل"],
      popular: false,
    },
    {
      id: "pro",
      name: "حرفه‌ای",
      price: "۹۹۰,۰۰۰",
      features: ["تا ۱۰,۰۰۰ مشتری", "کمپین نامحدود", "پشتیبانی ۲۴/۷"],
      popular: true,
    },
    {
      id: "enterprise",
      name: "سازمانی",
      price: "۲,۹۹۰,۰۰۰",
      features: ["مشتری نامحدود", "کمپین نامحدود", "مدیر اختصاصی"],
      popular: false,
    },
  ];

  return (
    <div className={darkMode ? "dark" : ""}>
      <div
        className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-[#0F172A] dark:via-[#1E293B] dark:to-[#0F172A] py-8 px-4"
        dir="rtl"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#1E3A8A]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F97316]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto">
          <Link
            href="/"
            className="flex items-center justify-center gap-3 mb-8"
          >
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

          <div className="mb-8">
            <div
              className="flex items-center justify-center max-w-2xl mx-auto"
              dir="ltr"
            >
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div className="relative">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-base transition-all duration-300 ${
                          currentStep >= step.number
                            ? "text-white shadow-lg scale-110"
                            : "bg-slate-200 dark:bg-slate-700 text-slate-400"
                        }`}
                        style={
                          currentStep >= step.number
                            ? {
                                background:
                                  "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
                              }
                            : undefined
                        }
                      >
                        {currentStep > step.number ? (
                          <CheckCircle2 className="w-6 h-6" />
                        ) : (
                          <step.icon className="w-6 h-6" />
                        )}
                      </div>
                    </div>
                    <p
                      className={`text-xs font-bold mt-2 text-center transition-colors ${
                        currentStep >= step.number
                          ? "text-[#1E3A8A] dark:text-[#3B82F6]"
                          : "text-slate-400"
                      }`}
                      dir="rtl"
                    >
                      {step.title}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="flex-1 h-1 mx-2 -mt-8">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          currentStep > step.number
                            ? "bg-gradient-to-l from-[#1E3A8A] to-[#3B82F6]"
                            : "bg-slate-200 dark:bg-slate-700"
                        }`}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl p-8 border-2 border-slate-200 dark:border-slate-700">
              {currentStep === 1 && (
                <div>
                  <h2
                    className="text-[1.75rem] font-black text-slate-900 dark:text-white mb-6"
                    style={{ lineHeight: "1.2" }}
                  >
                    اطلاعات شخصی
                  </h2>
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                          نام
                        </label>
                        <input
                          type="text"
                          placeholder="نام خود را وارد کنید"
                          className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium"
                          {...register("firstName", {
                            required: "نام الزامی است",
                          })}
                        />
                        {errors.firstName && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.firstName.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                          نام خانوادگی
                        </label>
                        <input
                          type="text"
                          placeholder="نام خانوادگی خود را وارد کنید"
                          className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium"
                          {...register("lastName", {
                            required: "نام خانوادگی الزامی است",
                          })}
                        />
                        {errors.lastName && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.lastName.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                        ایمیل
                      </label>
                      <input
                        type="email"
                        placeholder="email@example.com"
                        className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium"
                        {...register("email", {
                          required: "ایمیل الزامی است",
                          pattern: {
                            value:
                              /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "ایمیل معتبر نیست",
                          },
                        })}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                        شماره تماس
                      </label>
                      <input
                        type="tel"
                        placeholder="09123456789"
                        className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium"
                        {...register("phone", {
                          required: "شماره تماس الزامی است",
                          pattern: {
                            value: /^09\d{9}$/,
                            message: "شماره تماس معتبر نیست",
                          },
                        })}
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                        رمز عبور
                      </label>
                      <input
                        type="password"
                        placeholder="حداقل 8 کاراکتر"
                        className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium"
                        {...register("password", {
                          required: "رمز عبور الزامی است",
                          minLength: {
                            value: 8,
                            message: "رمز عبور باید حداقل 8 کاراکتر باشد",
                          },
                        })}
                      />
                      {errors.password && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.password.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div>
                  <h2
                    className="text-[1.75rem] font-black text-slate-900 dark:text-white mb-6"
                    style={{ lineHeight: "1.2" }}
                  >
                    اطلاعات کسب‌وکار
                  </h2>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                        نام کسب‌وکار
                      </label>
                      <input
                        type="text"
                        placeholder="نام شرکت یا فروشگاه"
                        className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium"
                        {...register("businessName", {
                          required: "نام کسب‌وکار الزامی است",
                        })}
                      />
                      {errors.businessName && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.businessName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                        صنعت
                      </label>
                      <select
                        className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium"
                        {...register("industry", {
                          required: "صنعت الزامی است",
                        })}
                      >
                        <option value="">انتخاب کنید</option>
                        <option>فروشگاه آنلاین</option>
                        <option>خدمات دیجیتال</option>
                        <option>آموزش</option>
                        <option>سلامت و پزشکی</option>
                        <option>سایر</option>
                      </select>
                      {errors.industry && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.industry.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                        تعداد مشتریان فعلی
                      </label>
                      <select
                        className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium"
                        {...register("customerCount", {
                          required: "تعداد مشتریان الزامی است",
                        })}
                      >
                        <option value="">انتخاب کنید</option>
                        <option>کمتر از 100</option>
                        <option>100 - 1,000</option>
                        <option>1,000 - 10,000</option>
                        <option>10,000 - 50,000</option>
                        <option>بیشتر از 50,000</option>
                      </select>
                      {errors.customerCount && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.customerCount.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                        وب‌سایت (اختیاری)
                      </label>
                      <input
                        type="url"
                        placeholder="https://example.com"
                        className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium"
                        {...register("website")}
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div>
                  <h2
                    className="text-[1.75rem] font-black text-slate-900 dark:text-white mb-6"
                    style={{ lineHeight: "1.2" }}
                  >
                    انتخاب پلن
                  </h2>
                  <div className="space-y-4">
                    {plans.map((plan) => (
                      <label
                        key={plan.id}
                        className={`block border-2 rounded-xl p-5 cursor-pointer transition-all hover:shadow-lg ${
                          plan.popular
                            ? "border-[#F97316] bg-[#F97316]/5"
                            : "border-slate-200 dark:border-slate-600 hover:border-[#1E3A8A]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="text-lg font-black text-slate-900 dark:text-white">
                                {plan.name}
                              </h4>
                              {plan.popular && (
                                <span className="px-3 py-1 bg-[#F97316] text-white text-xs font-bold rounded-full">
                                  محبوب‌ترین
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                              {plan.features.join(" • ")}
                            </p>
                            <p className="text-xl font-black text-[#1E3A8A] dark:text-[#3B82F6]">
                              {plan.price}{" "}
                              <span className="text-sm text-slate-500">
                                تومان/ماه
                              </span>
                            </p>
                          </div>
                          <input
                            type="radio"
                            value={plan.id}
                            className="w-5 h-5"
                            {...register("plan")}
                          />
                        </div>
                      </label>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-[#10B981]/10 border-2 border-[#10B981]/30 rounded-xl">
                    <p className="text-sm font-bold text-[#10B981] text-center">
                      ✓ 14 روز رایگان • بدون کارت اعتباری • لغو در هر زمان
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between mt-8 pt-6 border-t-2 border-slate-200 dark:border-slate-700">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handlePrev}
                  disabled={currentStep === 1}
                  className="font-bold text-slate-600 dark:text-slate-400 disabled:opacity-50"
                >
                  <ArrowRight className="w-5 h-5 ml-2" />
                  قبلی
                </Button>

                {currentStep < 3 ? (
                  <Button
                    type="button"
                    onClick={handleNext}
                    className="font-bold text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] px-8"
                    style={{
                      background:
                        "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
                    }}
                  >
                    بعدی
                    <ArrowLeft className="w-5 h-5 mr-2" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    className="font-bold text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] px-8"
                    style={{
                      background:
                        "linear-gradient(135deg, #10B981 0%, #059669 100%)",
                    }}
                  >
                    شروع رایگان
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                  </Button>
                )}
              </div>
            </div>
          </form>

          <div className="text-center mt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
              قبلاً ثبت‌نام کرده‌اید؟{" "}
              <Link
                href="/login"
                className="font-bold text-[#1E3A8A] dark:text-[#3B82F6] hover:underline"
              >
                ورود به حساب
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
