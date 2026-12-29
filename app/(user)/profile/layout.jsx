// import Sidebar from "@/components/layout/userSidebar/UserSidebar";

// const UserLayout = ({ children }) => {
//   return (
//     <div className="flex">
//       <div className="w-75 h-screen fixed right-0 top-0 bottom-0">
//         <Sidebar />
//       </div>
//       <div className="p-5 mr-75 flex-1">
//         {children}
//         {/* این بخش برای بارگذاری محتوای متغیر از صفحات مختلف استفاده می‌شود */}
//       </div>
//     </div>
//   );
// };

// export default UserLayout;

"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/userSidebar/UserSidebar";
import { MdMenu, MdClose } from "react-icons/md";

const UserLayout = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen w-full">
      {/* دکمه همبرگری موبایل و تبلت */}
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        className="lg:hidden fixed top-3 right-3 z-60 text-3xl text-[#ebd5ab] bg-[#222831] p-2 rounded-lg"
        aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <MdClose /> : <MdMenu />}
      </button>

      {/* پس‌زمینه هنگام باز بودن منو */}
      {menuOpen && (
        <div
          onClick={closeMenu}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* سایدبار */}
      <aside
        className={`w-75 h-screen fixed right-0 top-0 bottom-0 z-50
          transform transition-transform duration-300
          ${menuOpen ? "translate-x-0" : "translate-x-full"}
          lg:translate-x-0`}
      >
        <Sidebar onNavigate={closeMenu} />
      </aside>

      {/* محتوای صفحات */}
      <main className="w-full min-w-0 p-3 pt-16 sm:p-5 sm:pt-16 lg:mr-75 lg:w-[calc(100%-300px)] lg:pt-5">
        {children}
      </main>
    </div>
  );
};

export default UserLayout;
