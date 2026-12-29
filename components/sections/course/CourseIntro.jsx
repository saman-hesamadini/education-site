"use client";

import { useState } from "react";
import Link from "next/link";
import { FaCartShopping } from "react-icons/fa6";
import { FaCheckCircle } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

const CourseIntro = ({
  course,
  totalDuration,
  totalLessons,
  statusText,
  levelText,
}) => {
  const [loading, setLoading] = useState(false);

  const { cart, addToCart } = useCart();
  const { user } = useAuth();

  const isFree = false;
  const hasPurchased =
    user &&
    user.purchasedCourses?.some(
      (purchasedCourse) => purchasedCourse === course._id,
    );

  const hasDiscount = false;
  const finalPrice = hasDiscount ? course.discountPrice : course.price;
  const isCourseInCart = cart.some(
    (courseInCart) => courseInCart._id == course._id,
  );

  const addToCartHandler = () => {
    if (!user) {
      return toast.error("ابتدا باید وارد حساب خود شوید");
    }
    addToCart(course);
    toast.success("دوره با موفقیت به سبد خرید اضافه شد");
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-5 md:px-10">
      {/* Course Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Course Image */}
        <div className="relative overflow-hidden rounded-3xl min-h-70">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full min-h-70 object-cover"
          />
        </div>

        {/* Course Information */}
        <div className="flex flex-col justify-between gap-6 py-2">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-1 bg-blue-500 rounded-full" />
              <span className="text-sm text-blue-600 font-semibold">
                معرفی دوره آموزشی
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 leading-relaxed mb-5">
              {course.title}
            </h1>

            <p className="text-slate-500 leading-8 text-justify line-clamp-4">
              {course.shortDescription ||
                "توضیحات کوتاهی برای این دوره در دسترس نیست."}
            </p>
          </div>

          {/* Registration Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
            <div className="flex flex-wrap justify-between items-center gap-4">
              {!isFree && !hasPurchased && (
                <div>
                  <p className="text-sm text-slate-500 mb-1">هزینه ثبت‌نام</p>

                  {hasDiscount && (
                    <del className="text-sm text-slate-400">
                      {course.price?.toLocaleString()} تومان
                    </del>
                  )}

                  <p className="text-2xl font-extrabold text-slate-800">
                    {finalPrice?.toLocaleString()}
                    <span className="text-sm font-normal mr-1">تومان</span>
                  </p>
                </div>
              )}

              {hasPurchased ? (
                <div className="w-full flex flex-wrap items-center gap-3">
                  <FaCheckCircle className="text-emerald-500" size={25} />

                  <span className="font-bold text-emerald-600">
                    شما در این دوره ثبت‌نام کرده‌اید
                  </span>

                  <Link
                    href={`/learn/${course.slug}`}
                    className="mr-auto bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-xl transition-all"
                  >
                    شروع یادگیری
                  </Link>
                </div>
              ) : (
                <button
                  onClick={() => addToCartHandler(course)}
                  disabled={loading}
                  className={`
                  flex items-center justify-center gap-3
                  px-7 py-3.5 rounded-xl font-bold text-white
                  shadow-lg transition-all duration-300
                  hover:-translate-y-1 hover:shadow-xl cursor-pointer
                  disabled:opacity-50 disabled:cursor-not-allowed
                  ${
                    isFree
                      ? "bg-emerald-500 hover:bg-emerald-600"
                      : "bg-linear-to-r from-blue-500 to-violet-600"
                  }
                `}
                >
                  <FaCartShopping size={20} />

                  {loading
                    ? "در حال پردازش..."
                    : isFree
                      ? "ثبت‌نام رایگان"
                      : isCourseInCart
                        ? "به سبد خرید اضافه شده"
                        : "ثبت‌نام در دوره"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Course Features */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-10">
        <MetaItem label="وضعیت دوره" value={statusText} />
        <MetaItem label="سطح دوره" value={levelText} />
        <MetaItem label="مدت زمان" value={totalDuration} />
        <MetaItem label="تعداد جلسات" value={`${totalLessons} جلسه`} />
        <MetaItem label="روش پشتیبانی" value="تیکت و پرسش و پاسخ" />
        <MetaItem label="پیش‌نیاز" value="ندارد" />
      </div>
    </div>
  );

  function MetaItem({ label, value }) {
    return (
      <div
        className="
      bg-white border border-slate-200 rounded-2xl
      p-4 shadow-sm hover:shadow-md hover:border-blue-200
      transition-all duration-300
    "
      >
        <p className="text-xs text-slate-400 mb-2">{label}</p>

        <p className="font-bold text-sm text-slate-700">{value}</p>
      </div>
    );
  }

  //   return (
  //     <div className="flex justify-between mx-20">
  //       <div className="relative w-[46%]">
  //         <h1 className="mb-4 font-bold text-2xl">{course.title}</h1>

  //         <p className="text-justify line-clamp-3 overflow-hidden text-ellipsis">
  //           {course.shortDescription ||
  //             "توضیحات کوتاهی برای این دوره در دسترس نیست."}
  //         </p>

  //         <div className="flex justify-between items-center mt-7.5 absolute bottom-0 left-0 right-0">
  //           {hasPurchased ? (
  //             <div className="w-full flex items-center gap-2.5 text-[16px] font-bold text-[#10b981] bg-[#ecfdf5] p-2.5 rounded-2xl border-2 border-[#10b981]">
  //               <FaCheckCircle size="28px" color="#10b981" />
  //               <span>شما در این دوره ثبت‌ نام کرده‌اید</span>
  //               <Link
  //                 href={`/learn/${course.slug}`}
  //                 className="bg-[#10b981] text-white py-2.5 px-5 rounded-[50px] font-bold mr-auto transition-all duration-300 hover:bg-[#059669]"
  //               >
  //                 شروع یادگیری
  //               </Link>
  //             </div>
  //           ) : (
  //             <button
  //               onClick={() => addToCartHandler(course)}
  //               disabled={loading}
  //               className={`
  //                          bg-linear-to-r from-blue-500 to-violet-500
  //                          text-white py-4 px-8 border-0 rounded-[50px]
  //                          text-[1.2rem] font-bold cursor-pointer flex items-center gap-4
  //                          shadow-[0_10px_30px_rgba(59,130,246,0.3)] transition-all duration-300
  //                          ${isFree ? "bg-[#10b981] bg-none" : ""}
  //                          `}
  //             >
  //               <FaCartShopping size="22px" />
  //               <span>
  //                 {loading
  //                   ? "در حال پردازش..."
  //                   : isFree
  //                     ? "ثبت‌ نام رایگان"
  //                     : isCourseInCart
  //                       ? "به سبد خرید اضافه شده"
  //                       : "ثبت نام در دوره"}
  //               </span>
  //             </button>
  //           )}

  //           {!isFree && !hasPurchased && (
  //             <div className="text-center">
  //               {hasDiscount && (
  //                 <del className="text-[#94a3b8] ml-4">
  //                   {course.price?.toLocaleString()} تومان
  //                 </del>
  //               )}
  //               <p className="text-[25px] font-bold">
  //                 <span>{finalPrice?.toLocaleString()}</span>
  //                 <span> تومان</span>
  //               </p>
  //             </div>
  //           )}
  //         </div>
  //       </div>

  //       <div className="flex flex-wrap justify-between mx-8 gap-5 w-[40%]">
  //         <MetaItem label="وضعیت دوره" value={statusText} />
  //         <MetaItem label="سطح" value={levelText} />
  //         <MetaItem label="مدت زمان" value={totalDuration} />
  //         <MetaItem label="تعداد جلسات" value={`${totalLessons} جلسه`} />
  //         <MetaItem label="روش پشتیبانی" value="تیکت و پرسش و پاسخ" />
  //         <MetaItem label="پیش‌نیاز" value="ندارد" />
  //       </div>
  //     </div>
  //   );
  // };

  // function MetaItem({ label, value }) {
  //   return (
  //     <div className="courseDeatialBoxShadow w-[40%] p-3.75 rounded-[10px] border border-gray-300">
  //       <p className="">
  //         <b>{label}</b>
  //       </p>
  //       <p className="">{value}</p>
  //     </div>
  //   );
  // }
};

export default CourseIntro;
