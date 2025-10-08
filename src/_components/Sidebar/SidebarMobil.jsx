import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  Circle,
  CreditCard,
  ArrowUpDown,
  EllipsisVertical,
  Settings,
  User,
  LogOut,
  HelpCircle,
} from "lucide-react";

const SidebarMobil = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const mainLinks = [
    {
      name: "Overview",
      path: "/dashboard/overview",
      icon: <LayoutGrid size={18} />,
    },
    {
      name: "Accounts",
      path: "/dashboard/accounts",
      icon: <Circle size={18} />,
    },
    { name: "Cards", path: "/dashboard/cards", icon: <CreditCard size={18} /> },
    {
      name: "Transactions",
      path: "/dashboard/transactions",
      icon: <ArrowUpDown size={18} />,
    },
  ];

  const extraLinks = [
    {
      name: "Settings",
      path: "/dashboard/settings",
      icon: <Settings size={18} />,
    },
    { name: "Profile", path: "/dashboard/profile", icon: <User size={18} /> },
    { name: "Help", path: "/dashboard/help", icon: <HelpCircle size={18} /> },
    { name: "Logout", path: "/dashboard/logout", icon: <LogOut size={18} /> },
  ];

  const handleExpand = () => setIsExpanded((prev) => !prev);

  return (
    <div
      className={`fixed bottom-2 left-2 right-2 flex flex-col items-center bg-white/25 
        rounded-xl z-50 md:hidden backdrop-blur-sm
        border border-white/30 shadow-md shadow-gray-300/20
        max-w-[95%] mx-auto transition-all duration-500 overflow-hidden
        ${isExpanded ? "h-44" : "h-[68px]"}`}
    >
      {/* الأيقونات الأساسية */}
      <div className="flex justify-around items-center w-full py-4 transition-all duration-500">
        {mainLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-2 text-[10px] font-medium transition-all duration-300 
               ${isActive ? "text-black" : "text-gray-700 hover:text-gray-900"}`
            }
          >
            {({ isActive }) => (
              <>
                <div
                  className={`flex items-center justify-center w-9 h-9 rounded-md transition-all duration-300 
                    ${
                      isActive
                        ? "bg-black text-white scale-105 shadow-sm"
                        : "bg-transparent text-black hover:bg-gray-100"
                    }`}
                >
                  {link.icon}
                </div>
                <span
                  className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? "opacity-100 translate-x-0 w-auto text-xs font-bold"
                      : "opacity-0 -translate-x-2 w-0"
                  }`}
                >
                  {link.name}
                </span>
              </>
            )}
          </NavLink>
        ))}

        {/* زر التوسيع */}
        <button
          onClick={handleExpand}
          className={`flex items-center justify-center w-9 h-9 rounded-md transition-all duration-300
            ${
              isExpanded
                ? "bg-black text-white scale-105 shadow-sm"
                : "bg-transparent text-black hover:bg-gray-100"
            }`}
        >
          <EllipsisVertical size={18} />
        </button>
      </div>

      {/* القائمة الإضافية */}
      <div
        className={`flex flex-wrap justify-center gap-3 items-center w-full px-3 pb-3 transition-all duration-500
          ${
            isExpanded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-5 pointer-events-none"
          }`}
      >
        {extraLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-2 text-[10px] font-medium transition-all duration-300 
               ${isActive ? "text-black" : "text-gray-700 hover:text-gray-900"}`
            }
          >
            {({ isActive }) => (
              <>
                <div
                  className={`flex items-center justify-center w-9 h-9 rounded-md transition-all duration-300 
                    ${
                      isActive
                        ? "bg-black text-white scale-105 shadow-sm"
                        : "bg-transparent text-black hover:bg-gray-100"
                    }`}
                >
                  {link.icon}
                </div>
                <span
                  className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? "opacity-100 translate-x-0 w-auto text-xs font-bold"
                      : "opacity-0 -translate-x-2 w-0"
                  }`}
                >
                  {link.name}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default SidebarMobil;
