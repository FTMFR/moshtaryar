import { useState } from "react";
import {
  Save,
  User,
  Bell,
  Shield,
  Palette,
  Settings as SettingsIcon,
  Mail,
  Smartphone,
  Lock,
  Key,
  Moon,
  Sun,
  Globe,
  Database,
  KeyRound,
} from "lucide-react";
import { Card, CardHeader, CardContent } from "../../components/admin/ui/Card";
import { Button } from "../../components/admin/ui/Button";

export default function Settings() {
  const [profile, setProfile] = useState({
    name: "علی محمدی",
    email: "ali@example.com",
    phone: "۰۹۱۲۱۲۳۴۵۶۷",
  });
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
  });
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <div className="min-w-0 w-full max-w-full box-border">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-50 mb-2">
            تنظیمات
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium">
            پیکربندی سیستم و حساب کاربری
          </p>
        </div>
        <Button
          variant="primary"
          icon={<Save className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />}
          className="w-full sm:w-auto whitespace-nowrap"
        >
          <span className="hidden sm:inline">ذخیره تغییرات</span>
          <span className="sm:hidden">ذخیره</span>
        </Button>
      </div>

      <div className="space-y-6 max-w-3xl">
        {/* پروفایل */}
        <Card className="min-w-0 rounded-xl border-2 border-slate-200 dark:border-slate-500 shadow-sm dark:shadow-none">
          <CardHeader>
            <span className="flex items-center gap-2">
              <User className="w-5 h-5 text-slate-600 dark:text-slate-400 flex-shrink-0" />
              پروفایل
            </span>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                نام و نام خانوادگی
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, name: e.target.value }))
                }
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 dark:focus:border-violet-400"
                placeholder="نام شما"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                ایمیل
              </label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, email: e.target.value }))
                }
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 dark:focus:border-violet-400"
                placeholder="email@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                شماره موبایل
              </label>
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, phone: e.target.value }))
                }
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 dark:focus:border-violet-400"
                placeholder="۰۹۱۲۱۲۳۴۵۶۷"
              />
            </div>
          </CardContent>
        </Card>

        {/* اعلان‌ها */}
        <Card className="min-w-0 rounded-xl border-2 border-slate-200 dark:border-slate-500 shadow-sm dark:shadow-none">
          <CardHeader>
            <span className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400 flex-shrink-0" />
              اعلان‌ها
            </span>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex items-center gap-3 p-4 rounded-lg border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors">
              <Mail className="w-5 h-5 text-slate-500 dark:text-slate-400" />
              <input
                type="checkbox"
                checked={notifications.email}
                onChange={(e) =>
                  setNotifications((n) => ({ ...n, email: e.target.checked }))
                }
                className="w-5 h-5 text-violet-500 rounded focus:ring-violet-500"
              />
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                دریافت اعلان از طریق ایمیل
              </span>
            </label>
            <label className="flex items-center gap-3 p-4 rounded-lg border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors">
              <Smartphone className="w-5 h-5 text-slate-500 dark:text-slate-400" />
              <input
                type="checkbox"
                checked={notifications.sms}
                onChange={(e) =>
                  setNotifications((n) => ({ ...n, sms: e.target.checked }))
                }
                className="w-5 h-5 text-violet-500 rounded focus:ring-violet-500"
              />
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                دریافت اعلان از طریق پیامک
              </span>
            </label>
            <label className="flex items-center gap-3 p-4 rounded-lg border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors">
              <Bell className="w-5 h-5 text-slate-500 dark:text-slate-400" />
              <input
                type="checkbox"
                checked={notifications.push}
                onChange={(e) =>
                  setNotifications((n) => ({ ...n, push: e.target.checked }))
                }
                className="w-5 h-5 text-violet-500 rounded focus:ring-violet-500"
              />
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                اعلان‌های فوری (Push)
              </span>
            </label>
          </CardContent>
        </Card>

        {/* امنیت */}
        <Card className="min-w-0 rounded-xl border-2 border-slate-200 dark:border-slate-500 shadow-sm dark:shadow-none">
          <CardHeader>
            <span className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-slate-600 dark:text-slate-400 flex-shrink-0" />
              امنیت
            </span>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                رمز عبور فعلی
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 dark:focus:border-violet-400"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                رمز عبور جدید
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 dark:focus:border-violet-400"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                تکرار رمز عبور جدید
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 dark:focus:border-violet-400"
              />
            </div>
            <label className="flex items-center gap-3 p-4 rounded-lg border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors">
              <Key className="w-5 h-5 text-slate-500 dark:text-slate-400" />
              <input
                type="checkbox"
                checked={twoFactor}
                onChange={(e) => setTwoFactor(e.target.checked)}
                className="w-5 h-5 text-violet-500 rounded focus:ring-violet-500"
              />
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                احراز هویت دو مرحله‌ای (2FA)
              </span>
            </label>
            <Button variant="secondary" size="sm" icon={<Lock className="w-4 h-4" />}>
              تغییر رمز عبور
            </Button>
          </CardContent>
        </Card>

        {/* ظاهر */}
        <Card className="min-w-0 rounded-xl border-2 border-slate-200 dark:border-slate-500 shadow-sm dark:shadow-none">
          <CardHeader>
            <span className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-slate-600 dark:text-slate-400 flex-shrink-0" />
              ظاهر
            </span>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                حالت نمایش
              </label>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                از کلید حالت روشن/تاریک در هدر می‌توانید استفاده کنید.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-100 dark:bg-slate-700/50">
                  <Sun className="w-5 h-5 text-amber-500" />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    روشن
                  </span>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-100 dark:bg-slate-700/50">
                  <Moon className="w-5 h-5 text-slate-500" />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    تاریک
                  </span>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                زبان
              </label>
              <select className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500 dark:focus:border-violet-400">
                <option value="fa">فارسی</option>
                <option value="en">English</option>
                <option value="ar">العربية</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* سیستم */}
        <Card className="min-w-0 rounded-xl border-2 border-slate-200 dark:border-slate-500 shadow-sm dark:shadow-none">
          <CardHeader>
            <span className="flex items-center gap-2">
              <SettingsIcon className="w-5 h-5 text-slate-600 dark:text-slate-400 flex-shrink-0" />
              سیستم
            </span>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-600">
              <div className="flex items-center gap-3">
                <Database className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    پشتیبان‌گیری خودکار
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    آخرین پشتیبان: ۱۴۰۳/۰۸/۰۵
                  </p>
                </div>
              </div>
              <Button variant="secondary" size="sm">
                اجرا الان
              </Button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-600">
              <div className="flex items-center gap-3">
                <KeyRound className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    کلید API
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    برای اتصال سرویس‌های خارجی
                  </p>
                </div>
              </div>
              <Button variant="secondary" size="sm">
                مدیریت
              </Button>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg border border-slate-200 dark:border-slate-600">
              <Globe className="w-5 h-5 text-slate-500 dark:text-slate-400 flex-shrink-0" />
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                    منطقه زمانی
                  </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Asia/Tehran (IRST)
                </p>
              </div>
              <select className="me-auto px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500">
                <option value="Asia/Tehran">تهران</option>
                <option value="UTC">UTC</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
