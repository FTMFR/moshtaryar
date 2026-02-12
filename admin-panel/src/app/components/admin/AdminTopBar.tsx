import React, { useState, useEffect, useRef, useMemo } from "react";
import ReactDOM from "react-dom";
import {
  Bell,
  Search,
  Menu,
  User,
  Settings,
  LogOut,
  ChevronDown,
  Sun,
  Moon,
  LayoutDashboard,
  FileText,
  X,
} from "lucide-react";
import { Logo } from "./Logo";
import { searchAdminPages, type AdminPageItem } from "../../config/adminPages";

interface AdminTopBarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (value: boolean) => void;
  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: (value: boolean) => void;
  onPageChange?: (page: string) => void;
}

export function AdminTopBar({
  darkMode,
  setDarkMode,
  sidebarCollapsed,
  setSidebarCollapsed,
  mobileSidebarOpen,
  setMobileSidebarOpen,
  onPageChange,
}: AdminTopBarProps) {
  const [isDesktop, setIsDesktop] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchHighlightIndex, setSearchHighlightIndex] = useState(0);
  const profileDropdownRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchListRef = useRef<HTMLUListElement>(null);

  const searchResults = useMemo(
    () => searchAdminPages(searchQuery),
    [searchQuery],
  );
  const searchResultsNav = useMemo(
    () => searchResults.filter((p) => p.path !== "logout"),
    [searchResults],
  );
  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkDesktop();
    window.addEventListener("resize", checkDesktop);

    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(target)
      ) {
        setProfileDropdownOpen(false);
      }
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(target)
      ) {
        setNotificationsOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(target)) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset highlight when results or query change; clamp to list length
  useEffect(() => {
    setSearchHighlightIndex(0);
  }, [searchQuery, searchResultsNav.length]);
  const clampedHighlight = Math.min(
    searchHighlightIndex,
    Math.max(0, searchResultsNav.length - 1),
  );

  const handleSearchSelect = (page: AdminPageItem) => {
    if (page.path === "logout") return;
    onPageChange?.(page.path);
    setSearchQuery("");
    setSearchOpen(false);
    setMobileSidebarOpen(false);
    searchInputRef.current?.blur();
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (!searchOpen || searchResultsNav.length === 0) {
      if (e.key === "Escape") setSearchOpen(false);
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSearchHighlightIndex((i) => (i + 1) % searchResultsNav.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setSearchHighlightIndex(
          (i) => (i - 1 + searchResultsNav.length) % searchResultsNav.length,
        );
        break;
      case "Enter": {
        e.preventDefault();
        const idx = Math.min(
          Math.max(0, searchHighlightIndex),
          searchResultsNav.length - 1,
        );
        if (searchResultsNav[idx]) handleSearchSelect(searchResultsNav[idx]);
        break;
      }
      case "Escape":
        setSearchOpen(false);
        searchInputRef.current?.blur();
        break;
      default:
        break;
    }
  };

  // Scroll highlighted item into view (in modal)
  useEffect(() => {
    if (!searchOpen || !searchListRef.current) return;
    const el = searchListRef.current.children[clampedHighlight] as HTMLElement;
    el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [clampedHighlight, searchOpen]);

  // When search modal opens: focus input and lock body scroll
  useEffect(() => {
    if (searchOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => searchInputRef.current?.focus(), 0);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [searchOpen]);

  const handleMenuClick = () => {
    if (isDesktop) {
      setSidebarCollapsed(!sidebarCollapsed);
    } else {
      setMobileSidebarOpen(!mobileSidebarOpen);
    }
  };

  /** Toggle theme: AdminLayout useLayoutEffect applies .dark and color-scheme to <html> */
  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <header className="h-16 bg-white dark:bg-slate-800 shadow-sm transition-colors duration-300">
      <div className="h-full ps-4 pe-5 sm:ps-6 sm:pe-8 flex items-center gap-4 min-w-0">
        {/* Start (right in RTL): Hamburger + Logo */}
        <div className="flex items-center gap-3 flex-shrink-0 min-w-0">
          <button
            onClick={handleMenuClick}
            className="group w-10 h-10 flex items-center justify-center rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200"
          >
            <Menu className="w-5 h-5 text-slate-700 dark:text-slate-300 group-hover:text-white" />
          </button>

          <div className="flex items-center gap-2">
            <Logo size="sm" showText={false} />
            <span className="font-black text-slate-900 dark:text-white">
              مشتریار
            </span>
          </div>
        </div>

        {/* Search trigger – opens modal */}
        <div
          ref={searchRef}
          className="hidden md:block w-full max-w-xs lg:max-w-sm min-w-0"
        >
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 rounded-xl ps-3 pe-3 py-2 w-full min-w-0 transition-all border-2 bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500 text-start"
            aria-label="جستجوی صفحات"
          >
            <Search className="w-4 h-4 text-slate-500 dark:text-slate-400 flex-shrink-0" />
            <span className="text-sm text-slate-500 dark:text-slate-400 truncate">
              جستجوی صفحات (مثال: گزارش مالی، customers، کمپین)...
            </span>
          </button>
        </div>

        {/* Search modal – full-page blur overlay (portal so it covers sidebar too) + panel */}
        {searchOpen &&
          typeof document !== "undefined" &&
          ReactDOM.createPortal(
            <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4" role="dialog" aria-modal="true" aria-label="جستجوی صفحات">
              {/* Overlay: blur so dashboard + sidebar visible behind; light tint only */}
              <div
                className="absolute inset-0 backdrop-blur-xl bg-white/25 dark:bg-black/20"
                onClick={() => setSearchOpen(false)}
                aria-hidden="true"
              />
            {/* Panel */}
            <div
              className="relative w-full max-w-xl rounded-xl bg-white dark:bg-slate-800 shadow-2xl border-2 border-slate-200 dark:border-slate-600 overflow-hidden flex flex-col max-h-[calc(100vh-6rem)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button – top and left (top-right in RTL) */}
              <div className="flex items-center justify-between gap-2 p-3 border-b border-slate-200 dark:border-slate-600">
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                  aria-label="بستن"
                >
                  <X className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </button>
                {/* Search input */}
                <div className="flex-1 flex items-center gap-2 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 ps-3 pe-3 py-2 min-w-0">
                  <Search className="w-4 h-4 text-slate-500 dark:text-slate-400 flex-shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleSearchKeyDown}
                    placeholder="جستجوی صفحات (مثال: گزارش مالی، customers، کمپین)..."
                    className="bg-transparent border-none outline-none text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 w-full min-w-0 text-start"
                    aria-label="جستجوی صفحات"
                    aria-autocomplete="list"
                    role="combobox"
                  />
                </div>
              </div>
              {/* Hint line */}
              <div className="p-2 border-b border-slate-100 dark:border-slate-700">
                <p className="text-xs text-slate-500 dark:text-slate-400 px-2">
                  {searchQuery
                    ? `${searchResultsNav.length} نتیجه – با Enter انتخاب کنید`
                    : "همه صفحات – تایپ کنید برای فیلتر"}
                </p>
              </div>
              {/* Results list */}
              <ul
                ref={searchListRef}
                className="overflow-y-auto flex-1 min-h-0 py-1"
                role="listbox"
              >
                {searchResultsNav.map((page, index) => (
                  <li
                    key={page.path}
                    role="option"
                    aria-selected={index === clampedHighlight}
                  >
                    <button
                      type="button"
                      onClick={() => handleSearchSelect(page)}
                      onMouseEnter={() => setSearchHighlightIndex(index)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-right transition-colors ${
                        index === clampedHighlight
                          ? "bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-50"
                          : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/70"
                      }`}
                    >
                      {page.category === "secondary" ? (
                        <FileText className="w-4 h-4 text-slate-500 dark:text-slate-400 flex-shrink-0" />
                      ) : (
                        <LayoutDashboard className="w-4 h-4 text-slate-500 dark:text-slate-400 flex-shrink-0" />
                      )}
                      <span className="text-sm font-medium flex-1">
                        {page.label}
                      </span>
                      <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">
                        {page.path}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              {searchQuery && searchResultsNav.length === 0 && (
                <div className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">
                  نتیجه‌ای یافت نشد. کلمات کلیدی دیگر امتحان کنید.
                </div>
              )}
            </div>
          </div>,
            document.body
          )}

        {/* Spacer */}
        <div className="flex-1 min-w-0" />

        {/* End (left in RTL): Theme toggle + Notifications + Profile */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          {/* Dark/Light mode toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-600/80 text-slate-900 dark:text-slate-200 shadow-md hover:bg-slate-50/80 dark:hover:bg-slate-700/50 hover:text-slate-600 dark:hover:text-slate-400 hover:shadow-sm active:shadow-md transition-all duration-300 ease-out"
            title={darkMode ? "حالت روشن" : "حالت تاریک"}
            aria-label={darkMode ? "حالت روشن" : "حالت تاریک"}
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
          {/* Notifications */}
          <div className="relative" ref={notificationsRef}>
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-600/80 text-slate-900 dark:text-slate-200 shadow-md hover:bg-slate-50/80 dark:hover:bg-slate-700/50 hover:text-slate-600 dark:hover:text-slate-400 hover:shadow-sm active:shadow-md transition-all duration-300 ease-out"
            >
              <Bell className="w-4 h-4" />
              {/* Notification Badge */}
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-amber-500 rounded-full ring-2 ring-white dark:ring-slate-800" />
            </button>

            {/* Notifications Dropdown */}
            {notificationsOpen && (
              <div className="absolute left-0 mt-2 w-80 max-w-[85vw] bg-white dark:bg-slate-800 rounded-xl shadow-xl z-50">
                <div className="p-4 shadow-[0_1px_0_0_rgba(0,0,0,0.08)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.08)]">
                  <h3 className="font-bold text-slate-900 dark:text-slate-50">
                    اعلان‌ها
                  </h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {/* Notification Items */}
                  <div className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-[0_1px_0_0_rgba(0,0,0,0.05)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.05)]">
                    <div className="flex gap-3">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm text-slate-900 dark:text-slate-100 font-semibold">
                          کمپین جدید ایجاد شد
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                          کمپین &quot;بازگشت مشتری&quot; با موفقیت ایجاد شد
                        </p>
                        <span className="text-xs text-slate-400 dark:text-slate-500 mt-1 block">
                          ۵ دقیقه پیش
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-[0_1px_0_0_rgba(0,0,0,0.05)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.05)]">
                    <div className="flex gap-3">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm text-slate-900 dark:text-slate-100 font-semibold">
                          سفارش جدید ثبت شد
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                          سفارش #۱۲۳۴ توسط مشتری احمد رضایی ثبت شد
                        </p>
                        <span className="text-xs text-slate-400 dark:text-slate-500 mt-1 block">
                          ۱۵ دقیقه پیش
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <div className="flex gap-3">
                      <div className="w-2 h-2 bg-slate-300 rounded-full mt-2 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm text-slate-900 dark:text-slate-100 font-semibold">
                          گزارش ماهانه آماده است
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                          گزارش عملکرد ماه گذشته آماده مشاهده است
                        </p>
                        <span className="text-xs text-slate-400 dark:text-slate-500 mt-1 block">
                          ۲ ساعت پیش
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-3 shadow-[inset_0_1px_0_0_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] text-center">
                  <button className="text-sm text-slate-600 dark:text-slate-300 hover:underline font-semibold">
                    مشاهده همه اعلان‌ها
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Dropdown */}
          <div className="relative" ref={profileDropdownRef}>
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center gap-2 rounded-lg px-2 py-1.5 bg-slate-100 dark:bg-slate-600/80 shadow-md hover:bg-slate-50/80 dark:hover:bg-slate-700/50 hover:shadow-sm active:shadow-md transition-all duration-300 ease-out min-w-0"
            >
              <div className="hidden sm:flex flex-col items-end min-w-0">
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[120px]">
                  علی محمدی
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[120px]">
                  ali@example.com
                </span>
              </div>
              <div className="w-9 h-9 rounded-full bg-slate-500 dark:bg-slate-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-sm">
                ع
              </div>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 dark:text-slate-400 flex-shrink-0 transition-transform ${profileDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Profile Dropdown Menu */}
            {profileDropdownOpen && (
              <div className="absolute left-0 mt-2 w-64 max-w-[85vw] bg-white dark:bg-slate-800 rounded-xl shadow-xl z-50">
                {/* User Info Header */}
                <div className="p-4 shadow-[0_1px_0_0_rgba(0,0,0,0.08)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.08)]">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-slate-500 dark:bg-slate-600 flex items-center justify-center text-white font-bold shadow-lg">
                      ع
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-slate-900 dark:text-slate-50">
                        علی محمدی
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        ali@example.com
                      </p>
                    </div>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="py-2">
                  <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-right">
                    <User className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                      پروفایل من
                    </span>
                  </button>

                  <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-right">
                    <Settings className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                      تنظیمات
                    </span>
                  </button>
                </div>

                {/* Logout */}
                <div className="shadow-[inset_0_1px_0_0_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] py-2">
                  <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-right">
                    <LogOut className="w-5 h-5 text-red-600 dark:text-red-400" />
                    <span className="text-sm font-semibold text-red-600 dark:text-red-400">
                      خروج
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
