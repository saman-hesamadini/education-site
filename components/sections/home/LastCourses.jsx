// // "use client";

// // import CourseCard from "@/components/ui/CourseCard";
// // import axios from "axios";
// // import { useEffect, useState } from "react";

// // const LastCourses = () => {
// //   const [loading, setLoading] = useState(true);
// //   const [courses, setCourses] = useState([]);
// //   const [error, setError] = useState(false);

// //   useEffect(() => {
// //     const getLatestCourses = async () => {
// //       try {
// //         const res = await axios.get("/api/courses/latest");
// //         setCourses(res.data.courses || []);
// //       } catch (err) {
// //         console.error("Error fetching latest courses:", err);
// //         setError(true);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     getLatestCourses();
// //   }, []);

// //   return (
// //     <div className="container mx-auto pb-13">
// //       <div className="flex justify-between mx-18 items-center mb-10">
// //         <p
// //           className="text-xl font-alexandria font-bold relative inline-block after:content-['']  after:absolute after:-bottom-1.75 after:right-0 after:left-0 after:block after:h-3.75 after:w-[calc(100%+6px)] after:bg-[#ff73004f] after:-z-10
// //            after:[clip-path:polygon(6px_0,100%_0,100%_100%,0_100%)]"
// //         >
// //           آخرین دوره‌های آموزشی
// //         </p>
// //         <p className="text-lg font-alexandria font-semibold cursor-pointer">
// //           همه دوره‌ها
// //         </p>
// //       </div>

// //       <div className="flex justify-center flex-wrap gap-6.25">
// //         {loading
// //           ? "دوره‌ها در حال بارگذاری می‌باشند..."
// //           : error
// //             ? "دریافت دوره‌ها با خطا مواجه شد."
// //             : courses.length > 0
// //               ? courses.map((course) => (
// //                   <CourseCard key={course._id} {...course} />
// //                 ))
// //               : "هنوز دوره‌ای ثبت نشده است."}
// //       </div>
// //     </div>
// //   );
// // };

// // export default LastCourses;

// "use client";

// import CourseCard from "@/components/ui/CourseCard";
// import axios from "axios";
// import Link from "next/link";
// import { useEffect, useState } from "react";

// const LastCourses = () => {
//   const [loading, setLoading] = useState(true);
//   const [courses, setCourses] = useState([]);
//   const [error, setError] = useState(false);

//   useEffect(() => {
//     const getLatestCourses = async () => {
//       try {
//         const res = await axios.get("/api/courses/latest");
//         setCourses(res.data.courses || []);
//       } catch (err) {
//         console.error("Error fetching latest courses:", err);
//         setError(true);
//       } finally {
//         setLoading(false);
//       }
//     };

//     getLatestCourses();
//   }, []);

//   return (
//     <section className="container mx-auto px-4 sm:px-6 md:px-7.5 pb-13">
//       {/* عنوان بخش */}
//       <div className="flex justify-between items-center gap-3 mb-8 sm:mb-10 mx-0 sm:mx-4 md:mx-8 lg:mx-18">
//         <h2
//           className="
//             text-base sm:text-lg md:text-xl
//             font-alexandria font-bold
//             relative inline-block
//             after:content-['']
//             after:absolute
//             after:-bottom-1.75
//             after:right-0
//             after:left-0
//             after:block
//             after:h-3.75
//             after:w-[calc(100%+6px)]
//             after:bg-[#ff73004f]
//             after:-z-10
//             after:[clip-path:polygon(6px_0,100%_0,100%_100%,0_100%)]
//           "
//         >
//           آخرین دوره‌های آموزشی
//         </h2>

//         <Link
//           href="/courses"
//           className="text-sm sm:text-base md:text-lg font-alexandria font-semibold whitespace-nowrap hover:text-orange-500 transition-colors duration-200"
//         >
//           همه دوره‌ها
//         </Link>
//       </div>

//       {/* لیست دوره‌ها */}
//       <div className="flex justify-center flex-wrap gap-4 sm:gap-5 lg:gap-6.25">
//         {loading ? (
//           <p className="text-gray-500 text-sm sm:text-base">
//             دوره‌ها در حال بارگذاری می‌باشند...
//           </p>
//         ) : error ? (
//           <p className="text-red-500 text-sm sm:text-base">
//             دریافت دوره‌ها با خطا مواجه شد.
//           </p>
//         ) : courses.length > 0 ? (
//           courses.map((course) => <CourseCard key={course._id} {...course} />)
//         ) : (
//           <p className="text-gray-500 text-sm sm:text-base">
//             هنوز دوره‌ای ثبت نشده است.
//           </p>
//         )}
//       </div>
//     </section>
//   );
// };

// export default LastCourses;

"use client";

import CourseCard from "@/components/ui/CourseCard";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa";

const LastCourses = () => {
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    const getLatestCourses = async () => {
      try {
        const res = await axios.get("/api/courses/latest");
        setCourses(res.data.courses || []);
      } catch (err) {
        console.error("Error fetching latest courses:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    getLatestCourses();
  }, []);

  return (
    <section className="w-full py-10 sm:py-14">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-9 sm:mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-9 h-9 rounded-xl bg-[#ebd5ab]/30 text-[#b38b43] flex items-center justify-center">
                <FaGraduationCap size={20} />
              </span>

              <span className="text-sm font-semibold text-[#b38b43]">
                SAMLEARN ACADEMY
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-alexandria font-bold text-[#222831]">
              آخرین دوره‌های آموزشی
            </h2>

            <p className="text-gray-500 text-sm sm:text-base mt-3 leading-7">
              مهارت‌های جدید یاد بگیر و مسیر پیشرفتت رو شروع کن.
            </p>
          </div>

          <Link
            href="/header/courses"
            className="group inline-flex items-center justify-center gap-3 px-5 py-3 rounded-xl border border-[#ebd5ab] text-[#222831] font-semibold text-sm sm:text-base hover:bg-[#222831] hover:text-[#ebd5ab] hover:border-[#222831] transition-all duration-300"
          >
            مشاهده همه دوره‌ها
            <FiArrowLeft
              size={18}
              className="group-hover:-translate-x-1 transition-transform"
            />
          </Link>
        </div>

        {/* Courses */}
        <div className="relative">
          {/* Decorative Background */}
          <div className="absolute -top-8 right-0 w-32 h-32 bg-[#ebd5ab]/10 blur-3xl rounded-full pointer-events-none" />

          <div className="relative flex justify-center flex-wrap gap-5 sm:gap-6 lg:gap-7">
            {loading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="w-full max-w-57.5 rounded-xl overflow-hidden border border-gray-100 bg-white shadow-sm"
                >
                  <div className="h-44 bg-gray-200 animate-pulse" />

                  <div className="p-4 space-y-4">
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                    <div className="h-3 w-2/3 bg-gray-200 rounded animate-pulse" />
                    <div className="h-8 bg-gray-100 rounded animate-pulse" />
                  </div>
                </div>
              ))
            ) : error ? (
              <div className="w-full text-center py-12 bg-red-50 rounded-2xl">
                <p className="text-red-500 text-sm sm:text-base">
                  دریافت دوره‌ها با خطا مواجه شد.
                </p>
              </div>
            ) : courses.length > 0 ? (
              courses.map((course) => (
                <CourseCard key={course._id} {...course} />
              ))
            ) : (
              <div className="w-full text-center py-12 bg-gray-50 rounded-2xl">
                <p className="text-gray-500 text-sm sm:text-base">
                  هنوز دوره‌ای ثبت نشده است.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LastCourses;
