// "use client";

// import Link from "next/link";
// import { FaRegCircleUser } from "react-icons/fa6";
// import { FiBox } from "react-icons/fi";
// import { MdFavoriteBorder } from "react-icons/md";
// import { PiCaretLeft } from "react-icons/pi";
// import { RiLogoutBoxRLine, RiDashboardLine } from "react-icons/ri";
// import { useAuth } from "@/context/AuthContext";

// const UserProfileMenu = () => {
//   const { user, logout } = useAuth();

//   return (
//     <div className="absolute left-0 top-10 py-5 z-30 bg-white w-70 userProfileMenuShadow rounded-[10px] text-[16px] text-[rgb(56,56,56)] hidden group-hover:block">
//       <ul className="flex flex-col">
//         {/* پروفایل */}
//         <li className="hover:bg-sky-50 py-4 px-6">
//           <Link href="/profile">
//             <div className="flex justify-between items-center leading-none">
//               <p className="flex items-center gap-x-2.5">
//                 <FaRegCircleUser size="18px" />
//                 <span>پروفایل</span>
//               </p>
//               <PiCaretLeft size="13px" />
//             </div>
//           </Link>
//         </li>

//         {/* دوره های من */}
//         <li className="hover:bg-sky-50 py-4 px-6">
//           <Link href="/profile">
//             <div className="flex justify-between items-center leading-none">
//               <p className="flex items-center gap-x-2.5">
//                 <MdFavoriteBorder size="18px" />
//                 <span>دوره های من</span>
//               </p>
//               <PiCaretLeft size="13px" />
//             </div>
//           </Link>
//         </li>

//         {/* لایسنس های من */}
//         <li className="hover:bg-sky-50 py-4 px-6">
//           <Link href="/profile">
//             <div className="flex justify-between items-center leading-none">
//               <p className="flex items-center gap-x-2.5">
//                 <FiBox size="18px" />
//                 <span>لایسنس های من</span>
//               </p>
//               <PiCaretLeft size="13px" />
//             </div>
//           </Link>
//         </li>

//         {/* پنل مدیریت - فقط برای ادمین */}
//         {user?.role === "admin" && (
//           <li className="hover:bg-sky-50 py-4 px-6 border-t border-gray-100">
//             <Link href="/admin/dashboard">
//               <div className="flex justify-between items-center leading-none ">
//                 <p className="flex items-center gap-x-2.5">
//                   <RiDashboardLine size="18px" />
//                   <span>پنل مدیریت</span>
//                 </p>
//               </div>
//             </Link>
//           </li>
//         )}

//         {/* خروج از حساب */}
//         <li
//           className="pt-5 px-6 border-t border-gray-100 mt-2"
//           onClick={logout}
//         >
//           <div className="flex justify-between cursor-pointer">
//             <p className="flex items-center gap-x-2.5">
//               <RiLogoutBoxRLine size="18px" className="text-red-500" />
//               <span className="text-red-500">خروج از حساب کاربری</span>
//             </p>
//           </div>
//         </li>
//       </ul>
//     </div>
//   );
// };

// export default UserProfileMenu;

"use client";

import Link from "next/link";
import { FaRegCircleUser } from "react-icons/fa6";
import { FiBox } from "react-icons/fi";
import { MdFavoriteBorder } from "react-icons/md";
import { PiCaretLeft } from "react-icons/pi";
import { RiLogoutBoxRLine, RiDashboardLine } from "react-icons/ri";
import { useAuth } from "@/context/AuthContext";

const UserProfileMenu = ({ isOpen }) => {
  const { user, logout } = useAuth();

  return (
    <div
      className={`absolute left-0 top-10 py-5 z-30 bg-white w-70 userProfileMenuShadow rounded-[10px] text-[16px] text-[rgb(56,56,56)] ${
        isOpen ? "block" : "hidden"
      } lg:group-hover:block`}
    >
      <ul className="flex flex-col">
        {/* پروفایل */}
        <li className="hover:bg-sky-50 py-4 px-6">
          <Link href="/profile">
            <div className="flex justify-between items-center leading-none">
              <p className="flex items-center gap-x-2.5">
                <FaRegCircleUser size="18px" />
                <span>پروفایل</span>
              </p>
              <PiCaretLeft size="13px" />
            </div>
          </Link>
        </li>

        {/* دوره های من */}
        <li className="hover:bg-sky-50 py-4 px-6">
          <Link href="/profile">
            <div className="flex justify-between items-center leading-none">
              <p className="flex items-center gap-x-2.5">
                <MdFavoriteBorder size="18px" />
                <span>دوره های من</span>
              </p>
              <PiCaretLeft size="13px" />
            </div>
          </Link>
        </li>

        {/* لایسنس های من */}
        <li className="hover:bg-sky-50 py-4 px-6">
          <Link href="/profile">
            <div className="flex justify-between items-center leading-none">
              <p className="flex items-center gap-x-2.5">
                <FiBox size="18px" />
                <span>لایسنس های من</span>
              </p>
              <PiCaretLeft size="13px" />
            </div>
          </Link>
        </li>

        {/* پنل مدیریت - فقط برای ادمین */}
        {user?.role === "admin" && (
          <li className="hover:bg-sky-50 py-4 px-6 border-t border-gray-100">
            <Link href="/admin/dashboard">
              <div className="flex justify-between items-center leading-none">
                <p className="flex items-center gap-x-2.5">
                  <RiDashboardLine size="18px" />
                  <span>پنل مدیریت</span>
                </p>
              </div>
            </Link>
          </li>
        )}

        {/* خروج از حساب */}
        <li
          className="pt-5 px-6 border-t border-gray-100 mt-2"
          onClick={logout}
        >
          <div className="flex justify-between cursor-pointer">
            <p className="flex items-center gap-x-2.5">
              <RiLogoutBoxRLine size="18px" className="text-red-500" />
              <span className="text-red-500">خروج از حساب کاربری</span>
            </p>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default UserProfileMenu;
