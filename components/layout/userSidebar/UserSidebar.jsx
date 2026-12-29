// "use client";

// import Link from "next/link";

// // icons
// import { MdDashboard, MdLogout } from "react-icons/md";
// import { FaComments } from "react-icons/fa";
// import { SiCoursera } from "react-icons/si";
// import { IoMdSettings, IoIosAddCircle } from "react-icons/io";
// import { useAuth } from "@/context/AuthContext";
// import { usePathname } from "next/navigation";

// const UserSidebar = () => {
//   const { logout } = useAuth();
//   const pathname = usePathname();

//   return (
//     <>
//       <div className="w-full h-full bg-[#222831] py-5 pr-5">
//         <h2 className="border-b-3 border-[#ebd5ab47] pb-2.5 mb-6.25 text-xl text-[#ebd5ab]">
//           <Link href="/">سامان حسام الدینی</Link>
//         </h2>

//         <ul className="flex flex-col gap-2.5">
//           <li
//             className={`text-white text-[17px] py-1.5 px-2.5 ${
//               pathname === "/profile"
//                 ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
//                 : ""
//             }`}
//           >
//             <Link href="/profile" className="flex gap-2.5 items-center">
//               <MdDashboard size="20px" />
//               <span>پروفایل من</span>
//             </Link>
//           </li>

//           <li
//             className={`text-white text-[17px] py-1.5 px-2.5 ${
//               pathname === "/profile/courses"
//                 ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
//                 : ""
//             }`}
//           >
//             <Link href="/profile/courses" className="flex gap-2.5 items-center">
//               <SiCoursera size="20px" />
//               <span>دوره های من</span>
//             </Link>
//           </li>

//           <li
//             className={`text-white text-[17px] py-1.5 px-2.5 ${
//               pathname === "/profile/licenses"
//                 ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
//                 : ""
//             }`}
//           >
//             <Link
//               href="/profile/licenses"
//               className="flex gap-2.5 items-center"
//             >
//               <IoIosAddCircle size="20px" />
//               <span>لایسنس ها</span>
//             </Link>
//           </li>

//           <li
//             className={`text-white text-[17px] py-1.5 px-2.5 ${
//               pathname === "/profile/comments"
//                 ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
//                 : ""
//             }`}
//           >
//             <Link
//               href="/profile/comments"
//               className="flex gap-2.5 items-center"
//             >
//               <FaComments size="20px" />
//               <span>کامنت ها</span>
//             </Link>
//           </li>

//           <li
//             className={`text-white text-[17px] py-1.5 px-2.5 ${
//               pathname === "/profile/settings"
//                 ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
//                 : ""
//             }`}
//           >
//             <Link
//               href="/profile/settings"
//               className="flex gap-2.5 items-center"
//             >
//               <IoMdSettings size="20px" />
//               <span>تنظیمات پروفایل</span>
//             </Link>
//           </li>

//           <li className="text-white text-[17px] py-1.5 px-2.5">
//             <button
//               onClick={logout}
//               className="flex gap-2.5 items-center text-[17px] bg-transparent cursor-pointer"
//             >
//               <MdLogout size="20px" />
//               <span>خروج</span>
//             </button>
//           </li>
//         </ul>
//       </div>
//     </>
//   );
// };

// export default UserSidebar;

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { MdDashboard, MdLogout } from "react-icons/md";
import { FaComments } from "react-icons/fa";
import { SiCoursera } from "react-icons/si";
import { IoMdSettings, IoIosAddCircle } from "react-icons/io";

import { useAuth } from "@/context/AuthContext";

const UserSidebar = ({ onNavigate }) => {
  const { logout } = useAuth();
  const pathname = usePathname();

  const menuItems = [
    {
      href: "/profile",
      title: "پروفایل من",
      icon: <MdDashboard size="20px" />,
    },
    {
      href: "/profile/courses",
      title: "دوره های من",
      icon: <SiCoursera size="20px" />,
    },
    {
      href: "/profile/licenses",
      title: "لایسنس ها",
      icon: <IoIosAddCircle size="20px" />,
    },
    {
      href: "/profile/comments",
      title: "کامنت ها",
      icon: <FaComments size="20px" />,
    },
    {
      href: "/profile/settings",
      title: "تنظیمات پروفایل",
      icon: <IoMdSettings size="20px" />,
    },
  ];

  const isActive = (href) => {
    if (href === "/profile") {
      return pathname === "/profile";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogout = () => {
    onNavigate?.();
    logout();
  };

  return (
    <div className="w-full h-full overflow-y-auto bg-[#222831] py-5 pr-5 pl-5">
      {/* لوگو و نام */}
      <h2 className="border-b-3 border-[#ebd5ab47] pb-2.5 mb-6.25 text-xl text-[#ebd5ab]">
        <Link href="/" onClick={onNavigate}>
          سایت آموزشی سام لرن
        </Link>
      </h2>

      {/* لینک های منو */}
      <ul className="flex flex-col gap-2.5">
        {menuItems.map((item) => (
          <li
            key={item.href}
            className={`text-white text-[17px] py-1.5 px-2.5 transition-all duration-200 ${
              isActive(item.href)
                ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
                : "hover:bg-[#393e46] rounded-tr-[50px] rounded-br-[50px]"
            }`}
          >
            <Link
              href={item.href}
              onClick={onNavigate}
              className="flex gap-2.5 items-center"
            >
              {item.icon}
              <span>{item.title}</span>
            </Link>
          </li>
        ))}

        {/* خروج از حساب */}
        <li className="text-white text-[17px] py-1.5 px-2.5 hover:bg-[#393e46] rounded-tr-[50px] rounded-br-[50px] transition-all duration-200">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex gap-2.5 items-center text-right"
          >
            <MdLogout size="20px" />
            <span>خروج از حساب</span>
          </button>
        </li>
      </ul>
    </div>
  );
};

export default UserSidebar;
