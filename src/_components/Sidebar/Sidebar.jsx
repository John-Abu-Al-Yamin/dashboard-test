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

const navItems = [
  { name: "Overview", href: "/dashboard/overview", icon: LayoutGrid },
  { name: "Accounts", href: "/dashboard/accounts", icon: Circle },
  { name: "Cards", href: "/dashboard/cards", icon: CreditCard },
  { name: "Transactions", href: "/dashboard/transactions", icon: ArrowUpDown },
  { name: "Exchange", href: "/dashboard/exchange", icon: Monitor },
];
const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <>
      {/* Sidebar */}
      <div
        className={`md:static top-0 left-0 h-full 
          bg-white border-r border-gray-200 flex flex-col 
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
            <h1 className="text-xl font-semibold tracking-tight text-gray-900 transition-opacity duration-300">
              Menedz
              <span className="inline-block w-8 border-b-2 border-gray-900"></span>
              her
            </h1>
          )}
          {!isOpen && (
            <span className="text-lg font-bold text-gray-800">M</span>
          )}
          <span
            className={`rounded bg-gray-900 px-2 py-0.5 text-xs font-medium text-white transition-opacity duration-300 ${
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
                      ? "bg-black text-white shadow-md scale-[1.02]"
                      : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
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
        <div className="px-2 mb-4">
          <NavLink
            to="/settings"
            onClick={() => setIsMobileOpen(false)}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-300
              ${
                pathname === "/settings"
                  ? "bg-black text-white shadow-md scale-[1.02]"
                  : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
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
              Settings
            </span>
          </NavLink>
        </div>

        {/* زرار التحكم */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="hidden md:flex absolute -right-3 top-1/4 transform -translate-y-1/2 
                     bg-gray-200 hover:bg-gray-300 rounded-full p-1 shadow-md transition cursor-pointer"
        >
          {isOpen ? (
            <ChevronLeft size={18} className="text-gray-700" />
          ) : (
            <ChevronRight size={18} className="text-gray-700" />
          )}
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
