// import Sidebar from "@/components/layout/adminSidebar/AdminSidebar";

// const AdminLayout = ({ children }) => {
//   return (
//     <div className="flex">
//       <div className="w-67 h-screen fixed right-0 top-0 bottom-0">
//         <Sidebar />
//       </div>
//       <div className="p-5 mr-65 flex-1 min-w-0 w-full overflow-x-hidden">
//         {children}
//         {/* این بخش برای بارگذاری محتوای متغیر از صفحات مختلف استفاده می‌شود */}
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;

"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/adminSidebar/AdminSidebar";
import { IoMenu, IoClose } from "react-icons/io5";

const AdminLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="flex min-h-screen">
      {/* Mobile Sidebar Button */}
      <button
        type="button"
        onClick={() => setIsSidebarOpen((prev) => !prev)}
        className="lg:hidden fixed top-3 right-3 z-60 flex items-center justify-center p-2 rounded-lg bg-[#222831] text-[#ebd5ab] cursor-pointer"
        aria-label={isSidebarOpen ? "بستن منو" : "باز کردن منو"}
        aria-expanded={isSidebarOpen}
      >
        {isSidebarOpen ? <IoClose size="25px" /> : <IoMenu size="25px" />}
      </button>

      {/* Sidebar */}
      <div
        className={`w-67 h-screen fixed right-0 top-0 bottom-0 z-50 transform transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        } lg:translate-x-0`}
      >
        <Sidebar onNavigate={closeSidebar} />
      </div>

      {/* Main Content */}
      <div className="p-5 pt-16 lg:pt-5 lg:mr-67 flex-1 min-w-0 w-full overflow-x-hidden">
        {children}
      </div>
    </div>
  );
};

export default AdminLayout;
