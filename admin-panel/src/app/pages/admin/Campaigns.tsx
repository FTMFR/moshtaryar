import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  Calendar,
  Users,
  DollarSign,
  Clock,
  Edit,
  Trash2,
  Power,
  Gift,
  Bell,
  Cake,
} from "lucide-react";

interface Campaign {
  id: string;
  name: string;
  type: "birthday" | "reminder" | "cashback";
  status: "active" | "inactive" | "scheduled" | "completed";
  targetCustomers: number;
  sentCount: number;
  cashbackAmount?: number;
  expirationDate?: string;
  createdDate: string;
  lastRun?: string;
}

const mockCampaigns: Campaign[] = [
  {
    id: "1",
    name: "کمپین تولد اسفند ماه",
    type: "birthday",
    status: "active",
    targetCustomers: 45,
    sentCount: 38,
    createdDate: "1402/12/01",
    lastRun: "1402/12/15",
  },
  {
    id: "2",
    name: "کشبک خرید بهاری",
    type: "cashback",
    status: "active",
    targetCustomers: 120,
    sentCount: 120,
    cashbackAmount: 50000,
    expirationDate: "1403/01/31",
    createdDate: "1402/12/20",
    lastRun: "1402/12/20",
  },
  {
    id: "3",
    name: "یادآوری سبد خرید رها شده",
    type: "reminder",
    status: "active",
    targetCustomers: 85,
    sentCount: 72,
    createdDate: "1402/11/10",
    lastRun: "1402/12/14",
  },
  {
    id: "4",
    name: "کشبک مشتریان VIP",
    type: "cashback",
    status: "scheduled",
    targetCustomers: 25,
    sentCount: 0,
    cashbackAmount: 100000,
    expirationDate: "1403/02/15",
    createdDate: "1402/12/25",
  },
  {
    id: "5",
    name: "یادآوری خرید مجدد",
    type: "reminder",
    status: "inactive",
    targetCustomers: 200,
    sentCount: 156,
    createdDate: "1402/10/05",
    lastRun: "1402/11/20",
  },
  {
    id: "6",
    name: "کمپین تولد فروردین",
    type: "birthday",
    status: "completed",
    targetCustomers: 60,
    sentCount: 60,
    createdDate: "1402/01/01",
    lastRun: "1402/01/30",
  },
];

export default function Campaigns() {
  const navigate = useNavigate();
  const [campaigns] = useState<Campaign[]>(mockCampaigns);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fa-IR").format(amount) + " تومان";
  };

  const getCampaignTypeIcon = (type: Campaign["type"]) => {
    switch (type) {
      case "birthday":
        return <Cake className="w-5 h-5" />;
      case "reminder":
        return <Bell className="w-5 h-5" />;
      case "cashback":
        return <Gift className="w-5 h-5" />;
    }
  };

  const getCampaignTypeLabel = (type: Campaign["type"]) => {
    switch (type) {
      case "birthday":
        return "تولد";
      case "reminder":
        return "یادآوری";
      case "cashback":
        return "کشبک";
    }
  };

  const getCampaignTypeColor = (type: Campaign["type"]) => {
    switch (type) {
      case "birthday":
        return "bg-pink-500/10 text-pink-600";
      case "reminder":
        return "bg-blue-500/10 text-blue-600";
      case "cashback":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
    }
  };

  const getStatusBadge = (status: Campaign["status"]) => {
    const statusConfig = {
      active: {
        bg: "bg-emerald-500/10",
        text: "text-emerald-600 dark:text-emerald-400",
        label: "فعال",
      },
      inactive: {
        bg: "bg-slate-500/10",
        text: "text-slate-600 dark:text-slate-400",
        label: "غیرفعال",
      },
      scheduled: {
        bg: "bg-amber-500/10",
        text: "text-amber-600 dark:text-amber-400",
        label: "زمان‌بندی شده",
      },
      completed: {
        bg: "bg-slate-500/10",
        text: "text-slate-600 dark:text-slate-400",
        label: "تکمیل شده",
      },
    };

    const config = statusConfig[status];
    return (
      <span
        className={`px-3 py-1 ${config.bg} ${config.text} rounded-full text-sm font-bold`}
      >
        {config.label}
      </span>
    );
  };

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch = campaign.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || campaign.type === filterType;
    const matchesStatus =
      filterStatus === "all" || campaign.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleCreateCampaign = () => {
    navigate("/admin/create-campaign");
  };

  const stats = {
    total: campaigns.length,
    active: campaigns.filter((c) => c.status === "active").length,
    totalSent: campaigns.reduce((sum, c) => sum + c.sentCount, 0),
    totalTargeted: campaigns.reduce((sum, c) => sum + c.targetCustomers, 0),
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2">
            کمپین‌های بازاریابی
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-medium">
            مدیریت کمپین‌های تولد، یادآوری و کشبک
          </p>
        </div>
        <button
          onClick={handleCreateCampaign}
          className="flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 bg-amber-500 text-white font-bold rounded-lg hover:shadow-lg transition-all text-sm sm:text-base whitespace-nowrap"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="hidden sm:inline">ایجاد کمپین جدید</span>
          <span className="sm:hidden">کمپین جدید</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-slate-600 border-2 border-slate-200 dark:border-slate-500 rounded-xl p-5">
          <p className="text-sm text-slate-600 dark:text-slate-300 font-medium mb-1">
            کل کمپین‌ها
          </p>
          <p className="text-2xl font-black text-slate-900 dark:text-slate-50">
            {stats.total}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-600 border-2 border-slate-200 dark:border-slate-500 rounded-xl p-5">
          <p className="text-sm text-slate-600 dark:text-slate-300 font-medium mb-1">
            کمپین‌های فعال
          </p>
          <p className="text-2xl font-black text-emerald-600 dark:text-emerald-300">
            {stats.active}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-600 border-2 border-slate-200 dark:border-slate-500 rounded-xl p-5">
          <p className="text-sm text-slate-600 dark:text-slate-300 font-medium mb-1">
            پیام‌های ارسالی
          </p>
          <p className="text-2xl font-black text-slate-600 dark:text-slate-200">
            {stats.totalSent}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-600 border-2 border-slate-200 dark:border-slate-500 rounded-xl p-5">
          <p className="text-sm text-slate-600 dark:text-slate-300 font-medium mb-1">
            کل مخاطبین
          </p>
          <p className="text-2xl font-black text-amber-500 dark:text-amber-400">
            {stats.totalTargeted}
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-4 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="جستجوی کمپین..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-slate-500 dark:focus:border-slate-400"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white font-bold focus:outline-none focus:border-slate-500 dark:focus:border-slate-400"
          >
            <option value="all">همه انواع</option>
            <option value="birthday">تولد</option>
            <option value="reminder">یادآوری</option>
            <option value="cashback">کشبک</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white font-bold focus:outline-none focus:border-slate-500 dark:focus:border-slate-400"
          >
            <option value="all">همه وضعیت‌ها</option>
            <option value="active">فعال</option>
            <option value="inactive">غیرفعال</option>
            <option value="scheduled">زمان‌بندی شده</option>
            <option value="completed">تکمیل شده</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {filteredCampaigns.map((campaign) => (
          <div
            key={campaign.id}
            className="bg-white dark:bg-slate-600 border-2 border-slate-200 dark:border-slate-500 rounded-xl overflow-hidden hover:shadow-lg transition-shadow flex flex-col min-h-[280px]"
          >
            <div className="p-6 sm:p-7 border-b border-slate-200 dark:border-slate-500 flex-1 min-h-0 flex flex-col">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl ${getCampaignTypeColor(campaign.type)} flex items-center justify-center flex-shrink-0`}
                  >
                    {getCampaignTypeIcon(campaign.type)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-black text-slate-900 dark:text-slate-50 mb-2 truncate">
                      {campaign.name}
                    </h3>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span
                        className={`px-2 py-0.5 ${getCampaignTypeColor(campaign.type)} rounded text-xs font-bold`}
                      >
                        {getCampaignTypeLabel(campaign.type)}
                      </span>
                      {getStatusBadge(campaign.status)}
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5 sm:gap-6">
                <div className="flex items-center gap-3">
                  <Users className="w-4 h-4 text-slate-400 dark:text-slate-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-300">
                      مخاطبین
                    </p>
                    <p className="font-bold text-slate-900 dark:text-slate-50">
                      {campaign.targetCustomers}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-slate-400 dark:text-slate-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-300">
                      ارسال شده
                    </p>
                    <p className="font-bold text-slate-900 dark:text-slate-50">
                      {campaign.sentCount}
                    </p>
                  </div>
                </div>
                {campaign.cashbackAmount && (
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-4 h-4 text-slate-400 dark:text-slate-400 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-300">
                        مبلغ کشبک
                      </p>
                      <p className="font-bold text-emerald-600 dark:text-emerald-300">
                        {formatCurrency(campaign.cashbackAmount)}
                      </p>
                    </div>
                  </div>
                )}
                {campaign.expirationDate && (
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-slate-400 dark:text-slate-400 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-300">
                        انقضا
                      </p>
                      <p className="font-bold text-amber-500 dark:text-amber-400">
                        {campaign.expirationDate}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="flex-shrink-0 p-5 bg-slate-50 dark:bg-slate-700/80 border-t border-slate-200 dark:border-slate-500 flex items-center justify-between gap-3">
              <div className="text-xs text-slate-500 dark:text-slate-300 truncate min-w-0">
                {campaign.lastRun
                  ? `آخرین اجرا: ${campaign.lastRun}`
                  : "هنوز اجرا نشده"}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  type="button"
                  className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors"
                  title="فعال/غیرفعال"
                  aria-label="فعال/غیرفعال"
                >
                  <Power className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors"
                  title="ویرایش"
                  aria-label="ویرایش"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  title="حذف"
                  aria-label="حذف"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCampaigns.length === 0 && (
        <div className="bg-white dark:bg-slate-600 border-2 border-slate-200 dark:border-slate-500 rounded-xl p-12 text-center">
          <div className="w-20 h-20 bg-slate-100 dark:bg-slate-700 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Search className="w-10 h-10 text-slate-400 dark:text-slate-400" />
          </div>
          <h3 className="text-xl font-black text-slate-900 dark:text-slate-50 mb-2">
            کمپینی یافت نشد
          </h3>
          <p className="text-slate-600 dark:text-slate-300 mb-6">
            فیلترها را تغییر دهید یا کمپین جدیدی ایجاد کنید
          </p>
          <button
            onClick={handleCreateCampaign}
            className="inline-flex items-center gap-2 px-5 py-3 bg-amber-500 text-white font-bold rounded-lg hover:shadow-lg transition-all"
          >
            <Plus className="w-5 h-5" />
            ایجاد کمپین جدید
          </button>
        </div>
      )}
    </>
  );
}
