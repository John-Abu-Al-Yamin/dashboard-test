import { useState } from "react";
import {
  LayoutGrid,
  Circle,
  CreditCard,
  ArrowUpDown,
  Monitor,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { ModeToggle } from "../ModeToggle";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../LanguageSwitcher";

const Sidebar = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  const navItems = [
    {
      name: t("navigation.overview"),
      href: "/dashboard/overview",
      icon: LayoutGrid,
    },
    {
      name: t("navigation.accounts"),
      href: "/dashboard/accounts",
      icon: Circle,
    },
    { name: t("navigation.cards"), href: "/dashboard/cards", icon: CreditCard },
    {
      name: t("navigation.transactions"),
      href: "/dashboard/transactions",
      icon: ArrowUpDown,
    },
    {
      name: t("navigation.exchange"),
      href: "/dashboard/exchange",
      icon: Monitor,
    },
  ];

  // تحديد اتجاه الأيقونات بناءً على اللغة
  const isRTL = i18n.language === "ar";
  const ChevronIcon = isOpen
    ? isRTL
      ? ChevronRight
      : ChevronLeft
    : isRTL
    ? ChevronLeft
    : ChevronRight;

  return (
    <>
      {/* Sidebar */}
      <div
        className={`md:static top-0 left-0 h-full 
          bg-sidebar dark:bg-sidebar border-r border-sidebar-border dark:border-sidebar-border flex flex-col 
          transition-all duration-300 z-40
          ${
            isMobileOpen
              ? "translate-x-0 w-56"
              : "-translate-x-full md:translate-x-0"
          }
          ${isOpen ? "md:w-56" : "md:w-[58px]"}
        `}
      >
        {/* Brand Header */}
        <div className="mb-8 flex items-center justify-between px-4 pt-6">
          {isOpen && (
            <h1 className="text-xl font-semibold tracking-tight text-sidebar-foreground dark:text-sidebar-foreground transition-opacity duration-300">
              Menedz
              <span className="inline-block w-8 border-b-2 border-sidebar-foreground dark:border-sidebar-foreground"></span>
              her
            </h1>
          )}
          {!isOpen && (
            <span className="text-lg font-bold text-sidebar-foreground dark:text-sidebar-foreground">
              M
            </span>
          )}
          <span
            className={`rounded bg-sidebar-primary dark:bg-sidebar-primary px-2 py-0.5 text-xs font-medium text-sidebar-primary-foreground dark:text-sidebar-primary-foreground transition-opacity duration-300 ${
              isOpen ? "opacity-100" : "opacity-0 hidden"
            }`}
          >
            PRO
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-300
                  ${
                    isActive
                      ? "bg-sidebar-primary dark:bg-white text-sidebar-primary-foreground dark:text-black shadow-md scale-[1.02]"
                      : "text-sidebar-foreground dark:text-sidebar-foreground hover:bg-sidebar-accent dark:hover:bg-sidebar-accent hover:text-sidebar-accent-foreground dark:hover:text-sidebar-accent-foreground"
                  }`}
              >
                <Icon
                  className="h-[18px] w-[18px] shrink-0 transition-colors duration-300"
                  strokeWidth={1.5}
                />
                <span
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? "opacity-100 w-auto" : "opacity-0 w-0 hidden"
                  }`}
                >
                  {item.name}
                </span>
              </NavLink>
            );
          })}
        </nav>

        {/* Settings at Bottom */}
        <div className="px-2 mb-4 flex flex-col gap-2">
          {/* Settings */}
          <NavLink
            to="/settings"
            onClick={() => setIsMobileOpen(false)}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-300
      ${
        pathname === "/settings"
          ? "bg-sidebar-primary dark:bg-sidebar-primary text-sidebar-primary-foreground dark:text-sidebar-primary-foreground shadow-md scale-[1.02]"
          : "text-sidebar-foreground dark:text-sidebar-foreground hover:bg-sidebar-accent dark:hover:bg-sidebar-accent hover:text-sidebar-accent-foreground dark:hover:text-sidebar-accent-foreground"
      }`}
          >
            <Settings
              className="h-[18px] w-[18px] shrink-0 transition-colors duration-300"
              strokeWidth={1.5}
            />
            <span
              className={`transition-all duration-300 ${
                isOpen ? "opacity-100 w-auto" : "opacity-0 w-0 hidden"
              }`}
            >
              {t("navigation.settings")}
            </span>
          </NavLink>

          {/* Mode Toggle */}
          <div
            className={`flex items-center gap-3 rounded-lg px-1 py-2.5 text-sm font-medium cursor-pointer
      text-sidebar-foreground dark:text-sidebar-foreground hover:bg-sidebar-accent dark:hover:bg-sidebar-accent hover:text-sidebar-accent-foreground dark:hover:text-sidebar-accent-foreground`}
          >
            <ModeToggle />
            <span
              className={`${
                isOpen ? "opacity-100 w-auto" : "opacity-0 w-0 hidden"
              }`}
            >
              {t("settings.theme")}
            </span>
          </div>

          {/* Language Switcher */}
          <div
            className={`flex items-center gap-3 rounded-lg  py-2.5 text-sm font-medium
      text-sidebar-foreground dark:text-sidebar-foreground hover:bg-sidebar-accent dark:hover:bg-sidebar-accent hover:text-sidebar-accent-foreground dark:hover:text-sidebar-accent-foreground`}
          >
            {/* تمرير حالة الشريط الجانبي إلى LanguageSwitcher */}
            <LanguageSwitcher isSidebarOpen={isOpen} />
            <span
              className={`${
                isOpen ? "opacity-100 w-auto" : "opacity-0 w-0 hidden"
              }`}
            >
              {/* {t('settings.language')} */}
            </span>
          </div>
        </div>

        {/* زر التحكم - تم تعديله لدعم الاتجاه */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="hidden md:flex absolute -right-3 bottom-1/4 transform -translate-y-1/2 
                     bg-sidebar-accent dark:bg-sidebar-accent hover:bg-white dark:hover:bg-sidebar-primary rounded-full p-1 shadow-md transition cursor-pointer"
        >
          <ChevronIcon
            size={18}
            className="text-sidebar-foreground dark:text-sidebar-foreground"
          />
        </button>
      </div>

      {/* خلفية الموبايل */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Sidebar;
