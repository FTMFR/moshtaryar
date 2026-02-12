import {
  HelpCircle,
  BookOpen,
  MessageCircle,
  Mail,
  ExternalLink,
  ChevronLeft,
  FileText,
  Video,
  Search,
} from "lucide-react";
import { Card, CardHeader, CardContent } from "../../components/admin/ui/Card";
import { Button } from "../../components/admin/ui/Button";

const helpSections = [
  {
    title: "شروع کار با پنل",
    description: "آشنایی با بخش‌های اصلی، داشبورد و منوی کناری",
    icon: BookOpen,
    link: "#",
  },
  {
    title: "کمپین‌ها و اتوماسیون",
    description: "ساخت کمپین، روندهای خودکار و ارسال پیامک",
    icon: MessageCircle,
    link: "#",
  },
  {
    title: "مشتریان و سفارشات",
    description: "مدیریت مشتریان، کیف پول و سفارشات",
    icon: FileText,
    link: "#",
  },
  {
    title: "گزارش‌ها و آنالیتیکس",
    description: "نمودارها، گزارش مالی و تحلیل ترافیک",
    icon: Search,
    link: "#",
  },
];

export default function Help() {
  return (
    <div className="min-w-0 w-full max-w-full box-border">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-50 mb-2">
          راهنما
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium">
          راهنمای استفاده از پنل و پاسخ به سوالات متداول
        </p>
      </div>

      <div className="grid gap-6 max-w-3xl">
        <Card className="min-w-0 rounded-xl border-2 border-slate-200 dark:border-slate-500 shadow-sm dark:shadow-none">
          <CardHeader>
            <span className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-slate-600 dark:text-slate-400 flex-shrink-0" />
              دسته‌های راهنما
            </span>
          </CardHeader>
          <CardContent className="space-y-4">
            {helpSections.map((section, index) => {
              const Icon = section.icon;
              return (
                <a
                  key={index}
                  href={section.link}
                  className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:border-violet-200 dark:hover:border-violet-500/50 transition-all duration-200 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-900/40 flex items-center justify-center text-violet-600 dark:text-violet-400 flex-shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 dark:text-slate-50 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                      {section.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                      {section.description}
                    </p>
                  </div>
                  <ChevronLeft className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-violet-500 rotate-180 flex-shrink-0" />
                </a>
              );
            })}
          </CardContent>
        </Card>

        <Card className="min-w-0 rounded-xl border-2 border-slate-200 dark:border-slate-500 shadow-sm dark:shadow-none">
          <CardHeader>
            <span className="flex items-center gap-2">
              <Video className="w-5 h-5 text-slate-600 dark:text-slate-400 flex-shrink-0" />
              ویدیوهای آموزشی
            </span>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
              ویدیوهای کوتاه برای یادگیری سریع هر بخش
            </p>
            <Button
              variant="secondary"
              icon={<Video className="w-4 h-4 flex-shrink-0" />}
            >
              مشاهده ویدیوها
            </Button>
          </CardContent>
        </Card>

        <Card className="min-w-0 rounded-xl border-2 border-slate-200 dark:border-slate-500 shadow-sm dark:shadow-none">
          <CardHeader>
            <span className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-slate-600 dark:text-slate-400 flex-shrink-0" />
              تماس با پشتیبانی
            </span>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              در صورت بروز مشکل یا سوال، از طریق پشتیبانی یا بخش تنظیمات با ما در ارتباط باشید.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon={<MessageCircle className="w-4 h-4" />}>
                پشتیبانی
              </Button>
              <Button variant="secondary" size="sm" icon={<ExternalLink className="w-4 h-4" />}>
                سوالات متداول
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
