import {
  Eye,
  MousePointer,
  TrendingUp,
  Users,
  Clock,
  BarChart3,
  Download,
  Share2,
  Filter,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { StatCard } from "../../components/admin/ui/StatCard";
import { Card, CardHeader, CardContent } from "../../components/admin/ui/Card";
import { Button } from "../../components/admin/ui/Button";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "../../components/admin/ui/Table";

const trafficData = [
  { name: "شنبه", بازدید: 3200, کاربر: 2400 },
  { name: "یکشنبه", بازدید: 2800, کاربر: 1980 },
  { name: "دوشنبه", بازدید: 3900, کاربر: 2890 },
  { name: "سه‌شنبه", بازدید: 4100, کاربر: 3100 },
  { name: "چهارشنبه", بازدید: 3500, کاربر: 2650 },
  { name: "پنجشنبه", بازدید: 4200, کاربر: 3200 },
  { name: "جمعه", بازدید: 3800, کاربر: 2900 },
];

const sourceData = [
  { name: "جستجو", value: 4200, color: "#8b5cf6" },
  { name: "شبکه‌های اجتماعی", value: 3100, color: "#06b6d4" },
  { name: "مستقیم", value: 2800, color: "#10b981" },
  { name: "ارجاع", value: 1500, color: "#f59e0b" },
  { name: "سایر", value: 900, color: "#94a3b8" },
];

const campaignData = [
  { name: "کمپین تولد", کلیک: 1250, تبدیل: 340 },
  { name: "کشبک بهاری", کلیک: 980, تبدیل: 280 },
  { name: "یادآوری سبد", کلیک: 2100, تبدیل: 420 },
  { name: "نظرسنجی", کلیک: 750, تبدیل: 190 },
  { name: "عضویت باشگاه", کلیک: 1100, تبدیل: 310 },
];

const conversionData = [
  { name: "فروردین", نرخ: 2.4 },
  { name: "اردیبهشت", نرخ: 2.8 },
  { name: "خرداد", نرخ: 3.1 },
  { name: "تیر", نرخ: 2.9 },
  { name: "مرداد", نرخ: 3.5 },
  { name: "شهریور", نرخ: 3.2 },
  { name: "مهر", نرخ: 3.8 },
];

const topPages = [
  { page: "داشبورد", views: 12450, avgTime: "۲:۳۵" },
  { page: "محصولات", views: 8920, avgTime: "۱:۴۲" },
  { page: "سبد خرید", views: 6540, avgTime: "۳:۱۰" },
  { page: "پروفایل", views: 5210, avgTime: "۱:۲۰" },
  { page: "کمپین‌ها", views: 3890, avgTime: "۲:۰۵" },
];

export default function Analytics() {
  return (
    <div className="min-w-0 w-full max-w-full box-border">
      <div className="w-full max-w-full mb-6 sm:mb-8">
        <div className="w-full max-w-full flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex-1 w-full">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 dark:text-slate-50 mb-1 sm:mb-2 truncate">
              آنالیتیکس
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300 truncate">
              تحلیل و گزارش‌های تحلیلی ترافیک، تبدیل و کمپین‌ها
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              variant="secondary"
              size="sm"
              icon={<Filter className="w-4 h-4 flex-shrink-0" />}
              className="hidden sm:inline-flex"
            >
              فیلتر
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={<Share2 className="w-4 h-4 flex-shrink-0" />}
              className="hidden sm:inline-flex"
            >
              اشتراک
            </Button>
            <Button
              variant="primary"
              icon={<Download className="w-4 h-4 flex-shrink-0" />}
              className="w-full sm:w-auto"
            >
              دانلود گزارش
            </Button>
          </div>
        </div>
      </div>

      <div
        className="grid gap-4 sm:gap-6 mb-6 sm:mb-8"
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
        }}
      >
        <StatCard
          title="بازدید امروز"
          value="۱۲,۴۵۰"
          icon={Eye}
          iconColor="text-violet-600 dark:text-violet-400"
          iconBg="bg-violet-100 dark:bg-violet-900/30"
          change={18.2}
        />
        <StatCard
          title="کاربران فعال"
          value="۳,۲۸۰"
          icon={Users}
          iconColor="text-blue-600 dark:text-blue-400"
          iconBg="bg-blue-100 dark:bg-blue-900/30"
          change={8.5}
        />
        <StatCard
          title="نرخ تبدیل"
          value="۳.۲٪"
          icon={TrendingUp}
          iconColor="text-emerald-600 dark:text-emerald-400"
          iconBg="bg-emerald-100 dark:bg-emerald-900/30"
          change={5.1}
        />
        <StatCard
          title="میانگین مدت در صفحه"
          value="۲:۱۸"
          icon={Clock}
          iconColor="text-amber-600 dark:text-amber-400"
          iconBg="bg-amber-100 dark:bg-amber-900/30"
          change={-2.3}
        />
        <StatCard
          title="کلیک‌ها"
          value="۸,۹۲۰"
          icon={MousePointer}
          iconColor="text-cyan-600 dark:text-cyan-400"
          iconBg="bg-cyan-100 dark:bg-cyan-900/30"
          change={12.7}
        />
        <StatCard
          title="نرخ پرش"
          value="۳۸٪"
          icon={BarChart3}
          iconColor="text-pink-600 dark:text-pink-400"
          iconBg="bg-pink-100 dark:bg-pink-900/30"
          change={-4.2}
        />
      </div>

      <div
        className="grid gap-4 sm:gap-6 mb-6 sm:mb-8"
        style={{
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
        }}
      >
        <Card className="min-w-0 rounded-lg">
          <CardHeader>ترافیک هفتگی</CardHeader>
          <CardContent className="min-w-0">
            <div className="w-full min-w-0 h-[220px] sm:h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trafficData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                    className="dark:opacity-30"
                  />
                  <XAxis
                    dataKey="name"
                    stroke="#64748b"
                    style={{ fontSize: "11px" }}
                  />
                  <YAxis
                    stroke="#64748b"
                    style={{ fontSize: "11px" }}
                    tickFormatter={(v) => `${(v / 1000).toFixed(1)}K`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "none",
                      borderRadius: "8px",
                      color: "#fff",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Line
                    type="monotone"
                    dataKey="بازدید"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="کاربر"
                    stroke="#10b981"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="min-w-0 rounded-lg">
          <CardHeader>منبع ترافیک</CardHeader>
          <CardContent className="min-w-0">
            <div className="w-full min-w-0 h-[220px] sm:h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sourceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                    }
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    style={{ fontSize: "11px" }}
                  >
                    {sourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "none",
                      borderRadius: "8px",
                      color: "#fff",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {sourceData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs text-slate-600 dark:text-slate-300 truncate">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div
        className="grid gap-4 sm:gap-6 mb-6 sm:mb-8"
        style={{
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
        }}
      >
        <Card className="min-w-0 rounded-lg">
          <CardHeader>عملکرد کمپین‌ها</CardHeader>
          <CardContent className="min-w-0">
            <div className="w-full min-w-0 h-[220px] sm:h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={campaignData} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                    className="dark:opacity-30"
                  />
                  <XAxis type="number" stroke="#64748b" style={{ fontSize: "11px" }} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={90}
                    stroke="#64748b"
                    style={{ fontSize: "10px" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "none",
                      borderRadius: "8px",
                      color: "#fff",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar dataKey="کلیک" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="تبدیل" fill="#10b981" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="min-w-0 rounded-lg">
          <CardHeader>روند نرخ تبدیل (ماهانه)</CardHeader>
          <CardContent className="min-w-0">
            <div className="w-full min-w-0 h-[220px] sm:h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={conversionData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                    className="dark:opacity-30"
                  />
                  <XAxis
                    dataKey="name"
                    stroke="#64748b"
                    style={{ fontSize: "11px" }}
                  />
                  <YAxis
                    stroke="#64748b"
                    style={{ fontSize: "11px" }}
                    tickFormatter={(v) => `${v}%`}
                    domain={[0, 5]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "none",
                      borderRadius: "8px",
                      color: "#fff",
                      fontSize: "12px",
                    }}
                    formatter={(value: number | undefined) => [`${value ?? 0}%`, "نرخ تبدیل"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="نرخ"
                    stroke="#f59e0b"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="min-w-0 rounded-lg">
        <CardHeader action={<Button variant="ghost" size="sm">مشاهده همه</Button>}>
          صفحات پربازدید
        </CardHeader>
        <CardContent className="min-w-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>صفحه</TableHead>
                <TableHead>بازدید</TableHead>
                <TableHead>میانگین زمان</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topPages.map((row, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {row.page}
                    </span>
                  </TableCell>
                  <TableCell className="text-slate-600 dark:text-slate-300">
                    {row.views.toLocaleString("fa-IR")}
                  </TableCell>
                  <TableCell className="text-slate-600 dark:text-slate-300">
                    {row.avgTime} دقیقه
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
