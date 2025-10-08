import { Outlet } from "react-router-dom";
import Sidebar from "@/_components/Sidebar/Sidebar";
import SidebarMobil from "@/_components/Sidebar/SidebarMobil";

const DashboardLayout = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar كبيرة (للـ Desktop) */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      {/* Sidebar للموبايل */}
      <div className="block md:hidden">
        <SidebarMobil />
      </div>

      {/* المحتوى اللي بيتغير */}
      <div className="flex-1 bg-gray-100  overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
