import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutGrid,
  Circle,
  CreditCard,
  ArrowUpDown,
  Monitor,
  Settings,
  User,
  LogOut,
  HelpCircle,
  X,
  ChevronUp,
} from "lucide-react";
import { ModeToggle } from "../ModeToggle";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../LanguageSwitcher";

const SidebarMobil = () => {
  const { t, i18n } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(false);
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
    {
      name: t("navigation.cards"),
      href: "/dashboard/cards",
      icon: CreditCard,
    },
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

  const extraLinks = [
    {
      name: t("navigation.settings"),
      href: "/settings",
      icon: Settings,
    },
    {
      name: t("navigation.profile"),
      href: "/profile",
      icon: User,
    },
    {
      name: t("navigation.help"),
      href: "/help",
      icon: HelpCircle,
    },
    {
      name: t("navigation.logout"),
      href: "/logout",
      icon: LogOut,
    },
  ];

  const handleExpand = () => setIsExpanded((prev) => !prev);

  const renderNavLink = (item, isExtra = false) => {
    const Icon = item.icon;
    const isActive = pathname === item.href;

    return (
      <NavLink
        key={item.href}
        to={item.href}
        onClick={() => setIsExpanded(false)}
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
        <span className="font-medium whitespace-nowrap">{item.name}</span>
      </NavLink>
    );
  };

  return (
    <>
      {/* الشريط الأساسي للموبايل */}
      <div
        className={`fixed bottom-2 left-2 right-2 flex justify-around items-center 
    bg-gradient-to-br from-white/20 to-white/10 
    dark:bg-gradient-to-br dark:from-black/20 dark:to-black/10
    backdrop-blur-xl shadow-2xl shadow-black/10
    border border-white/40 dark:border-white/15
    rounded-2xl z-50 md:hidden max-w-[95%] mx-auto 
     overflow-hidden h-[68px]
    hover:shadow-3xl hover:shadow-black/20 transition-shadow duration-500`}
      >
        {navItems.slice(0, 4).map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={`flex items-center justify-center p-2 rounded-lg transition-all duration-300 mx-1 min-w-0 relative
                ${
                  isActive
                    ? "bg-sidebar-primary dark:bg-white text-sidebar-primary-foreground dark:text-black shadow-sm px-3"
                    : "text-sidebar-foreground dark:text-sidebar-foreground hover:bg-sidebar-accent dark:hover:bg-sidebar-accent"
                }`}
            >
              <div className="flex items-center gap-2">
                <Icon
                  className="h-5 w-5 transition-colors duration-300 flex-shrink-0"
                  strokeWidth={1.5}
                />
                {/* عرض الاسم فقط عند التفعيل بجانب الأيقونة */}
                {isActive && (
                  <span className="text-xs font-medium whitespace-nowrap">
                    {item.name.split(" ")[0]}
                  </span>
                )}
              </div>
            </NavLink>
          );
        })}

        {/* زر القائمة الموسعة */}
        <button
          onClick={handleExpand}
          className={`flex items-center justify-center p-2 rounded-lg transition-all duration-300 mx-1 min-w-0
            ${
              isExpanded
                ? "bg-sidebar-primary dark:bg-white text-sidebar-primary-foreground dark:text-black shadow-sm px-3"
                : "text-sidebar-foreground dark:text-sidebar-foreground hover:bg-sidebar-accent dark:hover:bg-sidebar-accent"
            }`}
        >
          <div className="flex items-center gap-2">
            <div
              className={`transition-transform duration-300 ${
                isExpanded ? "rotate-180" : ""
              }`}
            >
              <ChevronUp size={20} />
            </div>
            {/* عرض "المزيد" فقط عند التفعيل */}
            {isExpanded && (
              <span className="text-xs font-medium whitespace-nowrap">
                {t("navigation.more")}
              </span>
            )}
          </div>
        </button>
      </div>

      {/* القائمة الموسعة - تفتح من الأسفل */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-all duration-500 ease-in-out
          ${
            isExpanded
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
      >
        {/* الخلفية المعتمة */}
        <div
          className={`absolute inset-0 bg-black/60 dark:bg-black/60 backdrop-blur-sm transition-opacity duration-500
            ${isExpanded ? "opacity-100" : "opacity-0"}`}
          onClick={handleExpand}
        />

        {/* القائمة المنزلقة من الأسفل */}
        <div
          className={`absolute bottom-0 left-0 right-0 bg-sidebar dark:bg-sidebar rounded-t-3xl border-t border-sidebar-border dark:border-sidebar-border shadow-2xl
            transform transition-transform duration-500 ease-in-out
            ${isExpanded ? "translate-y-0" : "translate-y-full"}`}
        >
          {/* المؤشر للسحب */}
          <div className="flex justify-center pt-3 pb-2">
            <div className="w-12 h-1 bg-sidebar-border dark:bg-sidebar-border rounded-full" />
          </div>

          {/* الهيدر */}
          <div className="flex items-center justify-between px-6 pb-4 border-b border-sidebar-border dark:border-sidebar-border">
            <h1 className="text-xl font-semibold tracking-tight text-sidebar-foreground dark:text-sidebar-foreground">
              Menedz
              <span className="inline-block w-8 border-b-2 border-sidebar-foreground dark:border-sidebar-foreground mx-1" />
              her
              <span className="ml-2 rounded bg-sidebar-primary dark:bg-sidebar-primary px-2 py-0.5 text-xs font-medium text-sidebar-primary-foreground dark:text-sidebar-primary-foreground">
                PRO
              </span>
            </h1>
            <button
              onClick={handleExpand}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-sidebar-accent dark:bg-sidebar-accent text-sidebar-foreground dark:text-sidebar-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground transition-all duration-300"
            >
              <X size={20} />
            </button>
          </div>

          {/* المحتوى مع التمرير */}
          <div className="max-h-[70vh] overflow-y-auto pb-4">
            <div className="p-4 space-y-4">
              {/* التنقل الرئيسي */}
              <div className="space-y-1">
                <h3 className="text-xs font-semibold text-sidebar-foreground/70 dark:text-sidebar-foreground/70 uppercase tracking-wider mb-3 px-3">
                  {t("navigation.main")}
                </h3>
                {navItems.map(renderNavLink)}
              </div>

              {/* الروابط الإضافية */}
              <div className="space-y-1 pt-4 border-t border-sidebar-border dark:border-sidebar-border">
                <h3 className="text-xs font-semibold text-sidebar-foreground/70 dark:text-sidebar-foreground/70 uppercase tracking-wider mb-3 px-3">
                  {t("navigation.more")}
                </h3>
                {extraLinks.map((item) => renderNavLink(item, true))}
              </div>

              {/* الإعدادات */}
              <div className="space-y-1 pt-4 border-t border-sidebar-border dark:border-sidebar-border">
                <h3 className="text-xs font-semibold text-sidebar-foreground/70 dark:text-sidebar-foreground/70 uppercase tracking-wider mb-3 px-3">
                  {t("settings.title")}
                </h3>

                {/* تبديل السمة */}
                <div
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium cursor-pointer
                    text-sidebar-foreground dark:text-sidebar-foreground hover:bg-sidebar-accent dark:hover:bg-sidebar-accent hover:text-sidebar-accent-foreground dark:hover:text-sidebar-accent-foreground"
                >
                  <span>{t("settings.theme")}</span>
                  <ModeToggle />
                </div>

                {/* تبديل اللغة */}
                <div
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium
                    text-sidebar-foreground dark:text-sidebar-foreground hover:bg-sidebar-accent dark:hover:bg-sidebar-accent hover:text-sidebar-accent-foreground dark:hover:text-sidebar-accent-foreground"
                >
                  <span>{t("settings.language")}</span>
                  <LanguageSwitcher isSidebarOpen={true} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SidebarMobil;