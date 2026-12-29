// "use client";

// import Link from "next/link";

// // icons
// import { MdDashboard, MdCategory, MdLogout } from "react-icons/md";
// import { FaUsers, FaComments, FaShoppingCart } from "react-icons/fa";
// import { SiCoursera } from "react-icons/si";
// import { RiDiscountPercentFill } from "react-icons/ri";
// import { IoMdSettings, IoIosAddCircle } from "react-icons/io";
// import { useAuth } from "@/context/AuthContext";
// import { usePathname } from "next/navigation";

// const AdminSidebar = () => {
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
//               pathname === "/admin/dashboard"
//                 ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
//                 : ""
//             }`}
//           >
//             <Link href="/admin/dashboard" className="flex gap-2.5 items-center">
//               <MdDashboard size="20px" />
//               <span>داشبورد</span>
//             </Link>
//           </li>

//           <li
//             className={`text-white text-[17px] py-1.5 px-2.5 ${
//               pathname === "/admin/users"
//                 ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
//                 : ""
//             }`}
//           >
//             <Link href="/admin/users" className="flex gap-2.5 items-center">
//               <FaUsers size="20px" />
//               <span>کاربران</span>
//             </Link>
//           </li>

//           <li
//             className={`text-white text-[17px] py-1.5 px-2.5 ${
//               pathname === "/admin/comments"
//                 ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
//                 : ""
//             }`}
//           >
//             <Link href="/admin/comments" className="flex gap-2.5 items-center">
//               <FaComments size="20px" />
//               <span>کامنت ها</span>
//             </Link>
//           </li>

//           <li
//             className={`text-white text-[17px] py-1.5 px-2.5 ${
//               pathname === "/admin/courses"
//                 ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
//                 : ""
//             }`}
//           >
//             <Link href="/admin/courses" className="flex gap-2.5 items-center">
//               <SiCoursera size="20px" />
//               <span>دوره ها</span>
//             </Link>
//           </li>

//           <li
//             className={`text-white text-[17px] py-1.5 px-2.5 ${
//               pathname === "/admin/courses/add"
//                 ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
//                 : ""
//             }`}
//           >
//             <Link
//               href="/admin/courses/add"
//               className="flex gap-2.5 items-center"
//             >
//               <IoIosAddCircle size="20px" />
//               <span>اضافه کردن دوره</span>
//             </Link>
//           </li>

//           <li
//             className={`text-white text-[17px] py-1.5 px-2.5 ${
//               pathname === "/admin/categories"
//                 ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
//                 : ""
//             }`}
//           >
//             <Link
//               href="/admin/categories"
//               className="flex gap-2.5 items-center"
//             >
//               <MdCategory size="20px" />
//               <span>دسته بندی ها</span>
//             </Link>
//           </li>

//           <li
//             className={`text-white text-[17px] py-1.5 px-2.5 ${
//               pathname === "/admin/orders"
//                 ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
//                 : ""
//             }`}
//           >
//             <Link href="/admin/orders" className="flex gap-2.5 items-center">
//               <FaShoppingCart size="20px" />
//               <span>سفارش ها</span>
//             </Link>
//           </li>

//           <li
//             className={`text-white text-[17px] py-1.5 px-2.5 ${
//               pathname === "/admin/discounts"
//                 ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
//                 : ""
//             }`}
//           >
//             <Link href="/admin/discounts" className="flex gap-2.5 items-center">
//               <RiDiscountPercentFill size="20px" />
//               <span>تخفیف ها</span>
//             </Link>
//           </li>

//           <li
//             className={`text-white text-[17px] py-1.5 px-2.5 ${
//               pathname === "/admin/settings"
//                 ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
//                 : ""
//             }`}
//           >
//             <Link href="/admin/settings" className="flex gap-2.5 items-center">
//               <IoMdSettings size="20px" />
//               <span>تنظیمات</span>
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

// export default AdminSidebar;

"use client";

import Link from "next/link";

// icons
import { MdDashboard, MdCategory, MdLogout } from "react-icons/md";
import { FaUsers, FaComments, FaShoppingCart } from "react-icons/fa";
import { SiCoursera } from "react-icons/si";
import { RiDiscountPercentFill } from "react-icons/ri";
import { IoMdSettings, IoIosAddCircle } from "react-icons/io";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";

const AdminSidebar = ({ onNavigate }) => {
  const { logout } = useAuth();
  const pathname = usePathname();

  return (
    <>
      <div className="w-full h-full overflow-y-auto bg-[#222831] py-5 pr-5">
        <h2 className="border-b-3 border-[#ebd5ab47] pb-2.5 mb-6.25 text-xl text-[#ebd5ab]">
          <Link href="/" onClick={onNavigate}>
            سایت آموزشی سام لرن
          </Link>
        </h2>

        <ul className="flex flex-col gap-2.5">
          <li
            className={`text-white text-[17px] py-1.5 px-2.5 ${
              pathname === "/admin/dashboard"
                ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
                : ""
            }`}
          >
            <Link
              href="/admin/dashboard"
              onClick={onNavigate}
              className="flex gap-2.5 items-center"
            >
              <MdDashboard size="20px" />
              <span>داشبورد</span>
            </Link>
          </li>

          <li
            className={`text-white text-[17px] py-1.5 px-2.5 ${
              pathname === "/admin/users"
                ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
                : ""
            }`}
          >
            <Link
              href="/admin/users"
              onClick={onNavigate}
              className="flex gap-2.5 items-center"
            >
              <FaUsers size="20px" />
              <span>کاربران</span>
            </Link>
          </li>

          <li
            className={`text-white text-[17px] py-1.5 px-2.5 ${
              pathname === "/admin/comments"
                ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
                : ""
            }`}
          >
            <Link
              href="/admin/comments"
              onClick={onNavigate}
              className="flex gap-2.5 items-center"
            >
              <FaComments size="20px" />
              <span>کامنت ها</span>
            </Link>
          </li>

          <li
            className={`text-white text-[17px] py-1.5 px-2.5 ${
              pathname === "/admin/courses"
                ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
                : ""
            }`}
          >
            <Link
              href="/admin/courses"
              onClick={onNavigate}
              className="flex gap-2.5 items-center"
            >
              <SiCoursera size="20px" />
              <span>دوره ها</span>
            </Link>
          </li>

          <li
            className={`text-white text-[17px] py-1.5 px-2.5 ${
              pathname === "/admin/courses/add"
                ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
                : ""
            }`}
          >
            <Link
              href="/admin/courses/add"
              onClick={onNavigate}
              className="flex gap-2.5 items-center"
            >
              <IoIosAddCircle size="20px" />
              <span>اضافه کردن دوره</span>
            </Link>
          </li>

          <li
            className={`text-white text-[17px] py-1.5 px-2.5 ${
              pathname === "/admin/categories"
                ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
                : ""
            }`}
          >
            <Link
              href="/admin/categories"
              onClick={onNavigate}
              className="flex gap-2.5 items-center"
            >
              <MdCategory size="20px" />
              <span>دسته بندی ها</span>
            </Link>
          </li>

          <li
            className={`text-white text-[17px] py-1.5 px-2.5 ${
              pathname === "/admin/orders"
                ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
                : ""
            }`}
          >
            <Link
              href="/admin/orders"
              onClick={onNavigate}
              className="flex gap-2.5 items-center"
            >
              <FaShoppingCart size="20px" />
              <span>سفارش ها</span>
            </Link>
          </li>

          <li
            className={`text-white text-[17px] py-1.5 px-2.5 ${
              pathname === "/admin/discounts"
                ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
                : ""
            }`}
          >
            <Link
              href="/admin/discounts"
              onClick={onNavigate}
              className="flex gap-2.5 items-center"
            >
              <RiDiscountPercentFill size="20px" />
              <span>تخفیف ها</span>
            </Link>
          </li>

          <li
            className={`text-white text-[17px] py-1.5 px-2.5 ${
              pathname === "/admin/settings"
                ? "bg-[#393e46] font-bold rounded-tr-[50px] rounded-br-[50px] text-[#ebd5ab]!"
                : ""
            }`}
          >
            <Link
              href="/admin/settings"
              onClick={onNavigate}
              className="flex gap-2.5 items-center"
            >
              <IoMdSettings size="20px" />
              <span>تنظیمات</span>
            </Link>
          </li>

          <li className="text-white text-[17px] py-1.5 px-2.5">
            <button
              onClick={() => {
                onNavigate?.();
                logout();
              }}
              className="flex gap-2.5 items-center text-[17px] bg-transparent cursor-pointer"
            >
              <MdLogout size="20px" />
              <span>خروج</span>
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default AdminSidebar;
