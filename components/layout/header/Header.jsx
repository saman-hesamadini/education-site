// "use client";

// import { useState } from "react";

// // icons
// import { FaHome, FaMicrophone } from "react-icons/fa";
// import { IoSchool, IoMenu, IoClose } from "react-icons/io5";
// import { MdArticle } from "react-icons/md";
// import { SlBasket } from "react-icons/sl";
// import { LuUserRound } from "react-icons/lu";

// import Link from "next/link";
// import UserProfileMenu from "./UserProfileMenu";
// import { useAuth } from "@/context/AuthContext";
// import { useCart } from "@/context/CartContext";

// const Header = () => {
//   const { logout, loading, user } = useAuth();
//   const { cartCount } = useCart();
//   const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const closeMenu = () => setIsMenuOpen(false);

//   return (
//     <header className="fixed top-0 left-0 right-0 bg-white border-b border-[#d7dee0] z-50">
//       <div className="flex items-center justify-between py-3 px-4 sm:px-6 md:px-7.5 lg:py-5 lg:px-7.5">
//         {/* Logo */}
//         <Link href="/" onClick={closeMenu}>
//           <img
//             src="/images/Sami_Logo.png"
//             alt="logo"
//             className="w-12 sm:w-13 lg:w-15 rounded-full"
//           />
//         </Link>

//         {/* Desktop Menu */}
//         <nav className="hidden lg:block">
//           <ul className="flex items-center gap-6 xl:gap-10 text-[rgb(76,76,76)]">
//             <li className="hover:bg-[#f1f8ff] hover:text-[#333] transition-colors">
//               <Link href="/" className="flex items-center gap-2">
//                 <FaHome size="20px" />
//                 <span>صفحه اصلی</span>
//               </Link>
//             </li>

//             <li className="hover:bg-[#f1f8ff] hover:text-[#333] transition-colors">
//               <Link href="/header/courses" className="flex items-center gap-2">
//                 <IoSchool size="20px" />
//                 <span>دوره های آموزشی</span>
//               </Link>
//             </li>

//             <li className="hover:bg-[#f1f8ff] hover:text-[#333] transition-colors">
//               <Link href="/header/podcasts" className="flex items-center gap-2">
//                 <FaMicrophone size="20px" />
//                 <span>پادکست</span>
//               </Link>
//             </li>

//             <li className="hover:bg-[#f1f8ff] hover:text-[#333] transition-colors">
//               <Link href="/header/articles" className="flex items-center gap-2">
//                 <MdArticle size="20px" />
//                 <span>مقاله ها</span>
//               </Link>
//             </li>
//           </ul>
//         </nav>

//         {/* Cart & User */}
//         <div className="flex items-center gap-x-2 sm:gap-x-4">
//           {loading ? (
//             <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] bg-size-[200%_100%] bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] animate-skeletonLoading" />
//           ) : user ? (
//             <div className="border border-[rgba(128,128,128,0.32)] rounded-lg p-2 flex justify-center relative group cursor-pointer">
//               <LuUserRound size="22px" />
//               <UserProfileMenu logout={logout} />
//             </div>
//           ) : (
//             <Link href="/auth">
//               <button className="border border-gray-300 cursor-pointer py-2 px-3 sm:px-5 lg:px-7.5 bg-transparent font-medium rounded-lg text-xs sm:text-sm whitespace-nowrap">
//                 ورود | ثبت نام
//               </button>
//             </Link>
//           )}

//           <Link href="/cart">
//             <div className="relative border border-[rgba(128,128,128,0.32)] p-2 sm:p-2.5 rounded-lg flex justify-center items-center cursor-pointer">
//               {cartCount > 0 && (
//                 <div className="w-6.25 h-6.25 flex justify-center items-center border border-gray-400 bg-[rgb(255,200,0)] rounded-full absolute -top-2.5 -right-2.5 leading-none text-xs">
//                   {cartCount}
//                 </div>
//               )}
//               <SlBasket size="20px" />
//             </div>
//           </Link>

//           {/* Hamburger Button */}
//           <button
//             type="button"
//             onClick={() => setIsMenuOpen((prev) => !prev)}
//             className="lg:hidden flex items-center justify-center p-2 rounded-lg hover:bg-[#f1f8ff] transition-colors"
//             aria-label={isMenuOpen ? "بستن منو" : "باز کردن منو"}
//             aria-expanded={isMenuOpen}
//           >
//             {isMenuOpen ? <IoClose size="27px" /> : <IoMenu size="27px" />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMenuOpen && (
//         <nav className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-[#e2e8f0] shadow-[0_8px_20px_rgba(15,23,42,0.08)]">
//           <ul className="flex flex-col gap-1 p-4 text-[#4c4c4c]">
//             <li>
//               <Link
//                 href="/"
//                 onClick={closeMenu}
//                 className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f1f8ff] transition-colors"
//               >
//                 <FaHome size="20px" />
//                 <span>صفحه اصلی</span>
//               </Link>
//             </li>

//             <li>
//               <Link
//                 href="/header/courses"
//                 onClick={closeMenu}
//                 className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f1f8ff] transition-colors"
//               >
//                 <IoSchool size="20px" />
//                 <span>دوره های آموزشی</span>
//               </Link>
//             </li>

//             <li>
//               <Link
//                 href="/header/podcasts"
//                 onClick={closeMenu}
//                 className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f1f8ff] transition-colors"
//               >
//                 <FaMicrophone size="20px" />
//                 <span>پادکست</span>
//               </Link>
//             </li>

//             <li>
//               <Link
//                 href="/header/articles"
//                 onClick={closeMenu}
//                 className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f1f8ff] transition-colors"
//               >
//                 <MdArticle size="20px" />
//                 <span>مقاله ها</span>
//               </Link>
//             </li>
//           </ul>
//         </nav>
//       )}
//     </header>
//   );
// };

// export default Header;

"use client";

import { useState } from "react";

// icons
import { FaHome, FaMicrophone } from "react-icons/fa";
import { IoSchool, IoMenu, IoClose } from "react-icons/io5";
import { MdArticle } from "react-icons/md";
import { SlBasket } from "react-icons/sl";
import { LuUserRound } from "react-icons/lu";

import Link from "next/link";
import UserProfileMenu from "./UserProfileMenu";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

const Header = () => {
  const { logout, loading, user } = useAuth();
  const { cartCount } = useCart();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-[#d7dee0] z-50">
      <div className="flex items-center justify-between py-3 px-4 sm:px-6 md:px-7.5 lg:py-5 lg:px-7.5">
        {/* Logo */}
        <Link href="/" onClick={closeMenu}>
          <img
            src="/images/Sami_Logo.png"
            alt="logo"
            className="w-12 sm:w-13 lg:w-15 rounded-full"
          />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-6 xl:gap-10 text-[rgb(76,76,76)]">
            <li className="hover:bg-[#f1f8ff] hover:text-[#333] transition-colors">
              <Link href="/" className="flex items-center gap-2">
                <FaHome size="20px" />
                <span>صفحه اصلی</span>
              </Link>
            </li>

            <li className="hover:bg-[#f1f8ff] hover:text-[#333] transition-colors">
              <Link href="/header/courses" className="flex items-center gap-2">
                <IoSchool size="20px" />
                <span>دوره های آموزشی</span>
              </Link>
            </li>

            <li className="hover:bg-[#f1f8ff] hover:text-[#333] transition-colors">
              <Link href="/header/podcasts" className="flex items-center gap-2">
                <FaMicrophone size="20px" />
                <span>پادکست</span>
              </Link>
            </li>

            <li className="hover:bg-[#f1f8ff] hover:text-[#333] transition-colors">
              <Link href="/header/articles" className="flex items-center gap-2">
                <MdArticle size="20px" />
                <span>مقاله ها</span>
              </Link>
            </li>
          </ul>
        </nav>

        {/* Cart & User */}
        <div className="flex items-center gap-x-2 sm:gap-x-4">
          {loading ? (
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] bg-size-[200%_100%] bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] animate-skeletonLoading" />
          ) : user ? (
            <div
              className="border border-[rgba(128,128,128,0.32)] rounded-lg p-2 flex justify-center relative group cursor-pointer"
              onClick={() => setIsProfileMenuOpen((prev) => !prev)}
            >
              <LuUserRound size="22px" />
              <UserProfileMenu logout={logout} isOpen={isProfileMenuOpen} />
            </div>
          ) : (
            <Link href="/auth">
              <button className="border border-gray-300 cursor-pointer py-2 px-3 sm:px-5 lg:px-7.5 bg-transparent font-medium rounded-lg text-xs sm:text-sm whitespace-nowrap">
                ورود | ثبت نام
              </button>
            </Link>
          )}

          <Link href="/cart">
            <div className="relative border border-[rgba(128,128,128,0.32)] p-2 sm:p-2.5 rounded-lg flex justify-center items-center cursor-pointer">
              {cartCount > 0 && (
                <div className="w-6.25 h-6.25 flex justify-center items-center border border-gray-400 bg-[rgb(255,200,0)] rounded-full absolute -top-2.5 -right-2.5 leading-none text-xs">
                  {cartCount}
                </div>
              )}
              <SlBasket size="20px" />
            </div>
          </Link>

          {/* Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="lg:hidden flex items-center justify-center p-2 rounded-lg hover:bg-[#f1f8ff] transition-colors"
            aria-label={isMenuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <IoClose size="27px" /> : <IoMenu size="27px" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-[#e2e8f0] shadow-[0_8px_20px_rgba(15,23,42,0.08)]">
          <ul className="flex flex-col gap-1 p-4 text-[#4c4c4c]">
            <li>
              <Link
                href="/"
                onClick={closeMenu}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f1f8ff] transition-colors"
              >
                <FaHome size="20px" />
                <span>صفحه اصلی</span>
              </Link>
            </li>

            <li>
              <Link
                href="/header/courses"
                onClick={closeMenu}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f1f8ff] transition-colors"
              >
                <IoSchool size="20px" />
                <span>دوره های آموزشی</span>
              </Link>
            </li>

            <li>
              <Link
                href="/header/podcasts"
                onClick={closeMenu}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f1f8ff] transition-colors"
              >
                <FaMicrophone size="20px" />
                <span>پادکست</span>
              </Link>
            </li>

            <li>
              <Link
                href="/header/articles"
                onClick={closeMenu}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f1f8ff] transition-colors"
              >
                <MdArticle size="20px" />
                <span>مقاله ها</span>
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
