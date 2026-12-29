// "use client";

// import axios from "axios";
// import Image from "next/image";
// import Link from "next/link";
// import Swal from "sweetalert2";
// import { useEffect, useState } from "react";
// import toast from "react-hot-toast";

// const Courses = () => {
//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [message, setMessage] = useState({ text: "", type: "" });
//   const [searchTerm, setSearchTerm] = useState("");

//   useEffect(() => {
//     const getCourses = async () => {
//       try {
//         const res = await fetch(`/api/admin/courses?search=${searchTerm}`);
//         if (!res.ok) throw new Error();

//         const data = await res.json();
//         setCourses(data.courses || []);
//       } catch (err) {
//         console.error(err);
//         setMessage({ text: "خطا در بارگذاری لیست دوره‌ها", type: "error" });
//       } finally {
//         setLoading(false);
//       }
//     };

//     getCourses();
//   }, [searchTerm]);

//   if (loading) {
//     return (
//       <div className="w-350 my-8 mx-auto p-8 bg-[#ffffff] rounded-xl courseContainerShadow [direction:rtl]">
//         <p>در حال بارگذاری دوره‌ها...</p>
//       </div>
//     );
//   }

//   const deleteCourseHandler = async (courseSlug) => {
//     const result = await Swal.fire({
//       title: "حذف دوره!",
//       text: "مطمئن هستی که میخوای دوره رو حذف کنی؟",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "آره ، حذفش کن",
//       cancelButtonText: "خیر",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       const response = await axios.delete(`/api/admin/courses/${courseSlug}`);
//       if (response.data?.success) {
//         setCourses((prevCourses) =>
//           prevCourses.filter((course) => course.slug !== courseSlug),
//         );
//         Swal.fire({
//           title: "دوره با موفقیت حذف شد",
//           icon: "success",
//         });
//       }
//     } catch (err) {
//       toast.error("خطای سمت سرور ، دوباره تلاش کنید");
//     }
//   };

//   return (
//     <div className="w-262 my-8 mx-auto py-8 px-3 bg-[#ffffff] rounded-xl courseContainerShadow [direction:rtl] overflow-hidden">
//       <div className="flex justify-between items-center mb-8 max-[768px]:flex-col max-[768px]:gap-4 max-[768px]:items-stretch">
//         <h1 className="text-[32px] font-bold text-[#1e293b]">مدیریت دوره‌ها</h1>
//         <Link
//           href="/admin/courses/add"
//           className="bg-linear-to-r from-blue-500 to-violet-500 text-white py-[12.8px] px-6 rounded-lg font-semibold transition-transform duration-200 hover:-translate-y-0.5"
//         >
//           + اضافه کردن دوره جدید
//         </Link>
//       </div>

//       {/* جستجو */}
//       <div className="mb-6">
//         <input
//           type="text"
//           placeholder="جستجو در عنوان ..."
//           className="w-full max-w-100 py-[12.8px] px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px]"
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//       </div>

//       {message.text && (
//         <p
//           className={`p-4 rounded-lg my-4 text-center font-semibold ${
//             message.type === "success"
//               ? "bg-[#d1fae5] text-[#065f46]"
//               : message.type === "error"
//                 ? "bg-[#fee2e2] text-[#991b1b]"
//                 : ""
//           }`}
//         >
//           {message.text}
//         </p>
//       )}

//       {courses.length === 0 ? (
//         <p className="text-center p-12 text-[#64748b] text-[19.2px]">
//           هیچ دوره‌ای یافت نشد.
//         </p>
//       ) : (
//         <div className="overflow-x-auto rounded-[10px] tableShadow">
//           <table className="w-full border-collapse bg-white">
//             <thead>
//               <tr className="hover:bg-[rgba(161,159,159,0.128)]">
//                 <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                   تصویر
//                 </th>
//                 <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                   عنوان دوره
//                 </th>
//                 <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                   قیمت
//                 </th>
//                 <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                   درس‌ها
//                 </th>
//                 <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                   وضعیت
//                 </th>
//                 <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                   تاریخ ایجاد
//                 </th>
//                 <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                   عملیات
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {courses.map((course) => (
//                 <tr
//                   key={course._id}
//                   className="hover:bg-[rgba(161,159,159,0.128)]"
//                 >
//                   <td className="max-w-fit p-4 align-middle max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                     {course.thumbnail ? (
//                       <Image
//                         src={course.thumbnail}
//                         alt={course.title}
//                         width={80}
//                         height={50}
//                         className="rounded-md object-cover"
//                       />
//                     ) : (
//                       <div className="bg-[#e2e8f0] text-[#64748b] p-2 rounded-md text-[14.4px] text-center">
//                         بدون تصویر
//                       </div>
//                     )}
//                   </td>
//                   <td className="w-62 font-semibold p-2 text-center">
//                     <Link
//                       href={`#`}
//                       className="text-[#3b82f6] hover:underline text-center"
//                     >
//                       {course.title}
//                     </Link>
//                   </td>
//                   <td className="p-4 text-center">
//                     {course.isFree ? (
//                       <span className="bg-[#10b981] text-white py-[4.8px] px-[12.8px] rounded-[20px] text-[14.4px]">
//                         رایگان
//                       </span>
//                     ) : (
//                       <>
//                         {course.discountPrice ? (
//                           <>
//                             <div className="flex flex-col">
//                               <del>{course.price?.toLocaleString()} تومان</del>
//                               <span className="text-[#10b981] font-bold mr-2 flex">
//                                 {course.discountPrice?.toLocaleString()}تومان
//                               </span>
//                             </div>
//                           </>
//                         ) : (
//                           `${course.price?.toLocaleString()} تومان`
//                         )}
//                       </>
//                     )}
//                   </td>
//                   <td className="p-4 text-center">
//                     {course.lessonsCount || 0}
//                   </td>
//                   <td className="w-35 py-4 px-5 text-center">
//                     <span
//                       className={`py-[16.4px] px-3.5 rounded-[20px] text-[14.3px] font-medium ${
//                         course.status === "published"
//                           ? "bg-[#d1fae5] text-[#065f46]"
//                           : course.status === "draft"
//                             ? "bg-[#fee2e2] text-[#991b1b]"
//                             : course.status === "coming-soon"
//                               ? "bg-[#fef3c7] text-[#92400e]"
//                               : ""
//                       }`}
//                     >
//                       {course.status === "published"
//                         ? "منتشر شده"
//                         : course.status === "draft"
//                           ? "پیش‌نویس"
//                           : course.status === "coming-soon"
//                             ? "به زودی"
//                             : course.status}
//                     </span>
//                   </td>
//                   <td dir="ltr" className="p-4 align-middle">
//                     {new Date(course.createdAt).toLocaleDateString("fa-IR")}
//                   </td>
//                   <td className="p-4 text-center w-50 flex gap-2 pt-6">
//                     <Link
//                       href={`/admin/courses/${course.slug}/edit`}
//                       className="bg-[#3b82f6] border-none text-white py-2 px-2 rounded-md text-[14px] cursor-pointer hover:opacity-90"
//                     >
//                       ویرایش
//                     </Link>

//                     <button className="bg-[#f59e0b] text-white py-2 px-2 rounded-md text-[14px] cursor-pointer hover:opacity-90">
//                       {course.status === "published" ? "غیرفعال" : "انتشار"}
//                     </button>

//                     <button
//                       className="bg-[#ef4444] text-white py-2 px-2 rounded-md text-[14px] cursor-pointer hover:opacity-90"
//                       onClick={() => deleteCourseHandler(course.slug)}
//                     >
//                       حذف
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Courses;

"use client";

import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import Swal from "sweetalert2";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const getCourses = async () => {
      try {
        const res = await fetch(`/api/admin/courses?search=${searchTerm}`);
        if (!res.ok) throw new Error();

        const data = await res.json();
        setCourses(data.courses || []);
      } catch (err) {
        console.error(err);
        setMessage({ text: "خطا در بارگذاری لیست دوره‌ها", type: "error" });
      } finally {
        setLoading(false);
      }
    };

    getCourses();
  }, [searchTerm]);

  const deleteCourseHandler = async (courseSlug) => {
    const result = await Swal.fire({
      title: "حذف دوره!",
      text: "مطمئن هستی که میخوای دوره رو حذف کنی؟",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "آره ، حذفش کن",
      cancelButtonText: "خیر",
    });

    if (!result.isConfirmed) return;

    try {
      const response = await axios.delete(`/api/admin/courses/${courseSlug}`);

      if (response.data?.success) {
        setCourses((prevCourses) =>
          prevCourses.filter((course) => course.slug !== courseSlug),
        );

        Swal.fire({
          title: "دوره با موفقیت حذف شد",
          icon: "success",
        });
      }
    } catch (err) {
      toast.error("خطای سمت سرور ، دوباره تلاش کنید");
    }
  };

  if (loading) {
    return (
      <div className="w-full xl:w-262 my-8 mx-auto p-4 sm:p-8 bg-[#ffffff] rounded-xl courseContainerShadow [direction:rtl]">
        <p>در حال بارگذاری دوره‌ها...</p>
      </div>
    );
  }

  return (
    <div className="w-full xl:w-262 max-w-full my-8 mx-auto py-5 sm:py-8 px-3 bg-[#ffffff] rounded-xl courseContainerShadow [direction:rtl] overflow-hidden">
      {/* عنوان و افزودن دوره */}
      <div className="flex justify-between items-center mb-8 max-md:flex-col max-md:gap-4 max-md:items-stretch">
        <h1 className="text-[24px] sm:text-[32px] font-bold text-[#1e293b]">
          مدیریت دوره‌ها
        </h1>

        <Link
          href="/admin/courses/add"
          className="bg-linear-to-r from-blue-500 to-violet-500 text-white py-[12.8px] px-6 rounded-lg font-semibold text-center transition-transform duration-200 hover:-translate-y-0.5"
        >
          + اضافه کردن دوره جدید
        </Link>
      </div>

      {/* جستجو */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="جستجو در عنوان ..."
          className="w-full max-w-100 py-[12.8px] px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px]"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {message.text && (
        <p
          className={`p-4 rounded-lg my-4 text-center font-semibold ${
            message.type === "success"
              ? "bg-[#d1fae5] text-[#065f46]"
              : message.type === "error"
                ? "bg-[#fee2e2] text-[#991b1b]"
                : ""
          }`}
        >
          {message.text}
        </p>
      )}

      {courses.length === 0 ? (
        <p className="text-center p-8 sm:p-12 text-[#64748b] text-[19.2px]">
          هیچ دوره‌ای یافت نشد.
        </p>
      ) : (
        <>
          {/* کارت‌ها برای موبایل، تبلت و lg */}
          <div className="xl:hidden grid grid-cols-1 md:grid-cols-2 gap-4">
            {courses.map((course) => (
              <div
                key={course._id}
                className="min-w-0 bg-white rounded-[10px] tableShadow p-3 sm:p-4"
              >
                {/* تصویر و عنوان */}
                <div className="flex items-center gap-3 min-w-0 mb-4">
                  {course.thumbnail ? (
                    <Image
                      src={course.thumbnail}
                      alt={course.title}
                      width={80}
                      height={50}
                      className="w-20 h-12.5 rounded-md object-cover shrink-0"
                    />
                  ) : (
                    <div className="w-20 h-12.5 shrink-0 bg-[#e2e8f0] text-[#64748b] rounded-md text-[12px] flex items-center justify-center text-center">
                      بدون تصویر
                    </div>
                  )}

                  <Link
                    href="#"
                    className="text-[#3b82f6] hover:underline font-semibold min-w-0 wrap-break-word"
                  >
                    {course.title}
                  </Link>
                </div>

                {/* اطلاعات دوره */}
                <div className="grid grid-cols-2 gap-x-2 gap-y-4 text-[14px]">
                  <div className="min-w-0">
                    <p className="text-[#64748b] mb-2">قیمت</p>

                    {course.isFree ? (
                      <span className="inline-flex bg-[#10b981] text-white py-1 px-3 rounded-[20px] text-[13px]">
                        رایگان
                      </span>
                    ) : course.discountPrice ? (
                      <div className="flex flex-col gap-1">
                        <del className="text-[#64748b] text-[12px]">
                          {course.price?.toLocaleString()} تومان
                        </del>
                        <span className="text-[#10b981] font-bold wrap-break-word">
                          {course.discountPrice?.toLocaleString()} تومان
                        </span>
                      </div>
                    ) : (
                      <span className="wrap-break-word">
                        {course.price?.toLocaleString()} تومان
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="text-[#64748b] mb-2">درس‌ها</p>
                    <span>{course.lessonsCount || 0}</span>
                  </div>

                  <div>
                    <p className="text-[#64748b] mb-2">وضعیت</p>
                    <span
                      className={`inline-flex whitespace-nowrap py-1.5 px-3 rounded-[20px] text-[13px] font-medium ${
                        course.status === "published"
                          ? "bg-[#d1fae5] text-[#065f46]"
                          : course.status === "draft"
                            ? "bg-[#fee2e2] text-[#991b1b]"
                            : course.status === "coming-soon"
                              ? "bg-[#fef3c7] text-[#92400e]"
                              : ""
                      }`}
                    >
                      {course.status === "published"
                        ? "منتشر شده"
                        : course.status === "draft"
                          ? "پیش‌نویس"
                          : course.status === "coming-soon"
                            ? "به زودی"
                            : course.status}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <p className="text-[#64748b] mb-2">تاریخ ایجاد</p>
                    <span dir="ltr" className="inline-block text-[13px]">
                      {new Date(course.createdAt).toLocaleDateString("fa-IR")}
                    </span>
                  </div>
                </div>

                {/* عملیات */}
                <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-[#e2e8f0]">
                  <Link
                    href={`/admin/courses/${course.slug}/edit`}
                    className="flex-1 text-center bg-[#3b82f6] text-white py-2 px-2 rounded-md text-[13px] hover:opacity-90"
                  >
                    ویرایش
                  </Link>

                  <button className="flex-1 bg-[#f59e0b] text-white py-2 px-2 rounded-md text-[13px] hover:opacity-90">
                    {course.status === "published" ? "غیرفعال" : "انتشار"}
                  </button>

                  <button
                    className="flex-1 bg-[#ef4444] text-white py-2 px-2 rounded-md text-[13px] hover:opacity-90"
                    onClick={() => deleteCourseHandler(course.slug)}
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* جدول اصلی دسکتاپ؛ ظاهر اولیه حفظ شده */}
          <div className="hidden xl:block overflow-x-auto rounded-[10px] tableShadow">
            <table className="w-full border-collapse bg-white">
              <thead>
                <tr className="hover:bg-[rgba(161,159,159,0.128)]">
                  <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0]">
                    تصویر
                  </th>
                  <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0]">
                    عنوان دوره
                  </th>
                  <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0]">
                    قیمت
                  </th>
                  <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0]">
                    درس‌ها
                  </th>
                  <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0]">
                    وضعیت
                  </th>
                  <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0]">
                    تاریخ ایجاد
                  </th>
                  <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0]">
                    عملیات
                  </th>
                </tr>
              </thead>

              <tbody>
                {courses.map((course) => (
                  <tr
                    key={course._id}
                    className="hover:bg-[rgba(161,159,159,0.128)]"
                  >
                    <td className="max-w-fit p-4 align-middle">
                      {course.thumbnail ? (
                        <Image
                          src={course.thumbnail}
                          alt={course.title}
                          width={80}
                          height={50}
                          className="rounded-md object-cover"
                        />
                      ) : (
                        <div className="bg-[#e2e8f0] text-[#64748b] p-2 rounded-md text-[14.4px] text-center">
                          بدون تصویر
                        </div>
                      )}
                    </td>

                    <td className="w-62 font-semibold p-2 text-center">
                      <Link
                        href="#"
                        className="text-[#3b82f6] hover:underline text-center"
                      >
                        {course.title}
                      </Link>
                    </td>

                    <td className="p-4 text-center">
                      {course.isFree ? (
                        <span className="bg-[#10b981] text-white py-[4.8px] px-[12.8px] rounded-[20px] text-[14.4px]">
                          رایگان
                        </span>
                      ) : course.discountPrice ? (
                        <div className="flex flex-col">
                          <del>{course.price?.toLocaleString()} تومان</del>
                          <span className="text-[#10b981] font-bold mr-2 flex">
                            {course.discountPrice?.toLocaleString()}تومان
                          </span>
                        </div>
                      ) : (
                        `${course.price?.toLocaleString()} تومان`
                      )}
                    </td>

                    <td className="p-4 text-center">
                      {course.lessonsCount || 0}
                    </td>

                    <td className="w-35 py-4 px-5 text-center">
                      <span
                        className={`py-[16.4px] px-3.5 rounded-[20px] text-[14.3px] font-medium ${
                          course.status === "published"
                            ? "bg-[#d1fae5] text-[#065f46]"
                            : course.status === "draft"
                              ? "bg-[#fee2e2] text-[#991b1b]"
                              : course.status === "coming-soon"
                                ? "bg-[#fef3c7] text-[#92400e]"
                                : ""
                        }`}
                      >
                        {course.status === "published"
                          ? "منتشر شده"
                          : course.status === "draft"
                            ? "پیش‌نویس"
                            : course.status === "coming-soon"
                              ? "به زودی"
                              : course.status}
                      </span>
                    </td>

                    <td dir="ltr" className="p-4 align-middle">
                      {new Date(course.createdAt).toLocaleDateString("fa-IR")}
                    </td>

                    <td className="p-4 text-center w-50 flex gap-2 pt-6">
                      <Link
                        href={`/admin/courses/${course.slug}/edit`}
                        className="bg-[#3b82f6] border-none text-white py-2 px-2 rounded-md text-[14px] cursor-pointer hover:opacity-90"
                      >
                        ویرایش
                      </Link>

                      <button className="bg-[#f59e0b] text-white py-2 px-2 rounded-md text-[14px] cursor-pointer hover:opacity-90">
                        {course.status === "published" ? "غیرفعال" : "انتشار"}
                      </button>

                      <button
                        className="bg-[#ef4444] text-white py-2 px-2 rounded-md text-[14px] cursor-pointer hover:opacity-90"
                        onClick={() => deleteCourseHandler(course.slug)}
                      >
                        حذف
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default Courses;
