// "use client";

// import { useState } from "react";
// import dynamic from "next/dynamic";
// import Image from "next/image";
// import axios from "axios";
// import toast from "react-hot-toast";

// // CKEditor دینامیک
// const CKEditor = dynamic(() => import("@/components/sections/CKEditor"), {
//   ssr: false,
//   loading: () => <p>در حال بارگذاری ویرایشگر...</p>,
// });

// export default function AddCourse() {
//   const [formData, setFormData] = useState({
//     title: "",
//     slug: "",
//     shortDescription: "",
//     fullDescription: "<p>توضیحات کامل دوره را اینجا بنویسید...</p>",
//     price: "",
//     discountPrice: "",
//     isFree: false,
//     level: "beginner",
//     status: "draft",
//   });

//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState({ text: "", type: "" });
//   const [thumbnail, setThumbnail] = useState(null);
//   const [thumbnailPreview, setThumbnailPreview] = useState(null);
//   const [openChapter, setOpenChapter] = useState(0);
//   const [chapters, setChapters] = useState([
//     {
//       title: "",
//       lessons: [
//         {
//           title: "",
//           duration: "",
//           isFree: false,
//           videoUrl: "",
//         },
//       ],
//     },
//   ]);

//   const formHandle = (e) => {
//     const { name, value, checked, type } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const thumbnailHandler = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setThumbnail(file);
//       setThumbnailPreview(URL.createObjectURL(file));
//     }
//   };

//   const addCourseHandler = async () => {
//     if (!formData.title.trim())
//       return setMessage({
//         text: "وارد کردن عنوان دوره الزامی می باشد",
//         type: "error",
//       });
//     if (!formData.slug)
//       return setMessage({
//         text: "وارد کردن آدرس دوره الزامی می باشد",
//         type: "error",
//       });
//     if (!formData.shortDescription)
//       return setMessage({
//         text: "وارد کردن توضیح کوتاه دوره الزامی می باشد",
//         type: "error",
//       });
//     if (!formData.fullDescription)
//       return setMessage({
//         text: "وارد کردن توضیح کامل دوره الزامی می باشد",
//         type: "error",
//       });
//     if (!formData.price && !formData.isFree)
//       return setMessage({
//         text: "تعیین قیمت و رایگان بودن دوره الزامی می باشد",
//         type: "error",
//       });
//     if (!thumbnail)
//       return setMessage({
//         text: " انتخاب تصویر کاور دوره الزامی می باشد",
//         type: "error",
//       });

//     setLoading(true);
//     setMessage({ text: "", type: "" });

//     const data = new FormData();

//     data.append("title", formData.title);
//     data.append("slug", formData.slug);
//     data.append("shortDescription", formData.shortDescription);
//     data.append("fullDescription", formData.fullDescription);
//     data.append("price", formData.price || 0);
//     data.append("discountPrice", formData.discountPrice || "");
//     data.append("isFree", formData.isFree);
//     data.append("level", formData.level);
//     data.append("status", formData.status);
//     if (thumbnail) data.append("thumbnail", thumbnail);
//     data.append("chapters", JSON.stringify(chapters));

//     try {
//       const response = await axios.post("/api/admin/courses/add", data);
//       console.log(response);

//       if (response.data?.success) {
//         toast.success("دوره با موفقیت اضافه شد");
//         setFormData({
//           title: "",
//           slug: "",
//           shortDescription: "",
//           fullDescription: "<p>توضیحات کامل دوره را اینجا بنویسید...</p>",
//           price: "",
//           discountPrice: "",
//           isFree: false,
//           level: "beginner",
//           status: "draft",
//         });

//         setThumbnail(null);
//         setThumbnailPreview(null);

//         setChapters([
//           {
//             title: "",
//             lessons: [
//               {
//                 title: "",
//                 duration: "",
//                 isFree: false,
//                 videoUrl: "",
//               },
//             ],
//           },
//         ]);
//       } else {
//         toast.error("خطا در ثبت دوره");
//       }
//     } catch (err) {
//       toast.error("خطا در اتصال به سرور");
//       console.log("erorr :", err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateChapterTitle = (index, field, value) => {
//     setChapters((prev) =>
//       prev.map((chapter, i) =>
//         i === index ? { ...chapter, [field]: value } : chapter,
//       ),
//     );
//   };

//   const addChapter = () => {
//     setChapters((prev) => [
//       ...prev,
//       {
//         title: "",
//         lessons: [
//           {
//             title: "",
//             duration: "",
//             isFree: false,
//             videoUrl: "",
//           },
//         ],
//       },
//     ]);
//   };

//   const removeChapterHandler = (index) => {
//     if (chapters.length > 1) {
//       setChapters((prev) => prev.filter((chapter, i) => i !== index));
//     }
//   };

//   const updateLessonHandler = (chapterIndex, lessonIndex, field, value) => {
//     setChapters((prev) =>
//       prev.map((chapter, i) =>
//         i === chapterIndex
//           ? {
//               ...chapter,
//               lessons: chapter.lessons.map((lesson, index) =>
//                 index === lessonIndex ? { ...lesson, [field]: value } : lesson,
//               ),
//             }
//           : chapter,
//       ),
//     );
//   };

//   // const addLessonHandler = (index) => {
//   //   setChapters((prev) => [
//   //     ...prev,
//   //     prev.map((chapter, i) =>
//   //       i === index
//   //         ? {
//   //             title: "",
//   //             duration: "",
//   //             isFree: "",
//   //             videoUrl: "",
//   //           }
//   //         : prev,
//   //     ),
//   //   ]);
//   // };

//   const addLessonHandler = (index) => {
//     setChapters((prev) =>
//       prev.map((chapter, i) =>
//         i === index
//           ? {
//               ...chapter,
//               lessons: [
//                 ...chapter.lessons,
//                 {
//                   title: "",
//                   duration: "",
//                   isFree: false,
//                   videoUrl: "",
//                 },
//               ],
//             }
//           : chapter,
//       ),
//     );
//   };

//   const removeLessonHandler = (chapterIndex, lessonIndex) => {
//     setChapters((prev) =>
//       prev.map((chapter, chIndex) =>
//         chIndex === chapterIndex
//           ? {
//               ...chapter,
//               lessons: chapter.lessons.filter(
//                 (les, lesIndex) => lesIndex !== lessonIndex,
//               ),
//             }
//           : chapter,
//       ),
//     );
//   };

//   // [
//   //   {
//   //     title : 'فصل 1',
//   //     lessons : [
//   //       {
//   //         title : 'عنوان درس 1',
//   //         duration : '12:30',
//   //         isFree : false,
//   //         videoUrl : 'dl.next1code.ir/react/lessons1.mp4'
//   //       },
//   //       {
//   //         title : 'عنوان درس 2',
//   //         duration : '15:30',
//   //         isFree : false,
//   //         videoUrl : 'dl.next1code.ir/react/lessons1.mp4'
//   //       }
//   //     ]
//   //   },
//   //   {
//   //     title : 'فصل 2',
//   //     lessons : [
//   //       {
//   //         title : 'عنوان درس 1',
//   //         duration : '12:30',
//   //         isFree : false,
//   //         videoUrl : 'dl.next1code.ir/react/lessons1.mp4'
//   //       },
//   //       {
//   //         title : 'عنوان درس 2',
//   //         duration : '15:30',
//   //         isFree : false,
//   //         videoUrl : 'dl.next1code.ir/react/lessons1.mp4'
//   //       }
//   //     ]
//   //   }
//   // ]

//   return (
//     <div className="max-w-300 my-8 mx-auto p-8 bg-[#ffffff] rounded-xl addCourseContainerShadow [direction:rtl]">
//       <h1 className="relative text-[32px] font-bold text-[#1e293b] text-center mb-8">
//         اضافه کردن دوره جدید
//       </h1>
//       <span className="mx-auto -mt-3 mb-3 block h-1 w-20 rounded-sm bg-linear-to-r from-[#3b82f6] to-[#8b5cf6]"></span>

//       <form className="flex flex-col gap-7.5">
//         {/* عنوان */}
//         <div className="flex flex-col gap-2">
//           <label className="font-semibold text-[#334155] text-[16px]">
//             عنوان دوره *
//           </label>
//           <input
//             className="py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-[#f8fafc] focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow"
//             type="text"
//             name="title"
//             value={formData.title}
//             onChange={formHandle}
//             placeholder="مثال: آموزش کامل React از صفر تا صد"
//             required
//           />
//         </div>

//         <div className="flex flex-col gap-2">
//           <label className="font-semibold text-[#334155] text-[16px]">
//             آدرس URL دوره (slug)
//           </label>
//           <input
//             className="py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-[#f8fafc] focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow"
//             type="text"
//             name="slug"
//             value={formData.slug}
//             onChange={formHandle}
//             placeholder="مثال: react-js-complete-guide"
//             dir="ltr"
//             style={{ textAlign: "left", direction: "ltr" }}
//           />
//         </div>

//         {/* توضیح کوتاه */}
//         <div className="flex flex-col gap-2">
//           <label className="font-semibold text-[#334155] text-[16px]">
//             توضیح کوتاه (حداکثر 300 کاراکتر)
//           </label>
//           <textarea
//             className="py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-[#f8fafc] focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow min-h-25 resize-y"
//             name="shortDescription"
//             value={formData.shortDescription}
//             onChange={formHandle}
//             rows="3"
//             maxLength="300"
//             placeholder="خلاصه‌ای از دوره برای نمایش در کارت دوره"
//           />
//         </div>

//         {/* توضیح کامل با CKEditor */}
//         <div className="flex flex-col gap-2">
//           <label className="font-semibold text-[#334155] text-[16px]">
//             توضیحات کامل دوره *
//           </label>
//           <CKEditor
//             data={formData.fullDescription}
//             onChange={(data) =>
//               setFormData((prev) => ({
//                 ...prev,
//                 fullDescription: data,
//               }))
//             }
//           />
//           {/* <CKEditor
//   data={formData.fullDescription}
//   onChange={(event, editor) => {
//     const data = editor.getData();

//     setFormData((prev) => ({
//       ...prev,
//       fullDescription: data,
//     }));
//   }}
// /> */}
//         </div>

//         {/* قیمت و تخفیف */}
//         <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
//           <div className="flex flex-col gap-2">
//             <label className="font-semibold text-[#334155] text-[16px]">
//               قیمت (تومان)
//             </label>
//             <input
//               className="py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-[#f8fafc] focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow"
//               type="number"
//               name="price"
//               value={formData.price}
//               onChange={formHandle}
//               disabled={formData.isFree}
//               min="0"
//             />
//           </div>

//           <div className="flex flex-col gap-2">
//             <label className="font-semibold text-[#334155] text-[16px]">
//               قیمت با تخفیف
//             </label>
//             <input
//               className="py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-[#f8fafc] focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow"
//               type="number"
//               name="discountPrice"
//               value={formData.discountPrice}
//               onChange={formHandle}
//               disabled={formData.isFree}
//               min="0"
//             />
//           </div>

//           <div className="flex items-center gap-3 mt-2">
//             <label className="flex gap-2.5">
//               <input
//                 className="w-4.5 h-4.5 accent-[#3b82f6]"
//                 type="checkbox"
//                 name="isFree"
//                 checked={formData.isFree}
//                 onChange={formHandle}
//               />
//               <span>دوره رایگان</span>
//             </label>
//           </div>
//         </div>

//         {/* سطح و وضعیت */}
//         <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
//           <div className="flex flex-col gap-2">
//             <label className="font-semibold text-[#334155] text-[16px]">
//               سطح دوره
//             </label>
//             <select
//               name="level"
//               value={formData.level}
//               onChange={formHandle}
//               className="py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-[#f8fafc] focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow"
//             >
//               <option value="beginner">مبتدی</option>
//               <option value="intermediate">متوسط</option>
//               <option value="advanced">پیشرفته</option>
//             </select>
//           </div>

//           <div className="flex flex-col gap-2">
//             <label className="font-semibold text-[#334155] text-[16px]">
//               وضعیت انتشار
//             </label>
//             <select
//               name="status"
//               value={formData.status}
//               onChange={formHandle}
//               className="py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-[#f8fafc] focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow"
//             >
//               <option value="draft">پیش‌نویس</option>
//               <option value="published">منتشر شده</option>
//               <option value="coming-soon">به زودی</option>
//             </select>
//           </div>
//         </div>

//         {/* تصویر کاور */}
//         <div className="flex flex-col gap-2">
//           <label className="font-semibold text-[#334155] text-[16px]">
//             تصویر کاور دوره *
//           </label>
//           <input
//             type="file"
//             accept="image/*"
//             required
//             className="py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-white cursor-pointer focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow"
//             onChange={thumbnailHandler}
//           />
//           {thumbnailPreview && (
//             <div className="mt-4 text-center">
//               <Image
//                 src={thumbnailPreview}
//                 alt="پیش‌نمایش"
//                 width={300}
//                 height={200}
//                 className="rounded-[10px] object-cover thumbnailShadow max-h-75"
//               />
//             </div>
//           )}
//         </div>

//         {/* ایجاد منو اکاردئون فصل ها */}
//         <div className="bg-[#f8fafc] p-8 rounded-2xl border-2 border-dashed border-[#cbd5e1] mt-8">
//           <h3 className="text-[25.6px] font-bold text-[#1e293b] mb-6">
//             فصل ها و دوره ها
//           </h3>
//           <div className="flex flex-col gap-4">
//             {chapters.map((chapter, chIndex) => (
//               <div
//                 key={chIndex}
//                 className={`${"bg-white rounded-xl chapterItemShadow overflow-hidden transition-all"} ${
//                   openChapter === chIndex
//                     ? "chapterItemOpenShadow border-2 border-[#3b82f6]"
//                     : ""
//                 }`}
//               >
//                 <div
//                   className="p-6 bg-[#f1f5f9] cursor-pointer flex gap-5 justify-between items-center transition-[background] duration-300 hover:bg-[#e2e8f0]"
//                   onClick={() =>
//                     setOpenChapter(openChapter === chIndex ? null : chIndex)
//                   }
//                 >
//                   <div className="flex items-center gap-4 flex-1 max-[768px]:flex-col max-[768px]:items-start">
//                     <span className="font-bold text-[#3b82f6] text-[17.6px]">
//                       فصل {chIndex + 1}
//                     </span>
//                     <input
//                       type="text"
//                       placeholder="عنوان فصل را وارد کنید"
//                       value={chapter.title || ""}
//                       onClick={(e) => e.stopPropagation()} // جلوگیری از بسته شدن آکاردئون موقع تایپ
//                       onChange={(e) =>
//                         updateChapterTitle(chIndex, "title", e.target.value)
//                       }
//                       className="flex-1 p-3.25 border-2 border-transparent rounded-lg text-[17.6px] bg-white focus:outline-none focus:border-[#3b82f6]"
//                     />
//                   </div>

//                   <div className="flex items-[normal] gap-4 max-[768px]:mt-4 max-[768px]:w-full max-[768px]:justify-between">
//                     <span className="text-[#64748b] text-[16px]">
//                       {chapter.lessons.length} درس
//                     </span>

//                     {chapters.length > 1 && (
//                       <button
//                         type="button"
//                         onClick={() => removeChapterHandler(chIndex)}
//                         className="bg-[#ef4444] text-white py-2 px-4 border-none rounded-md text-[16px] cursor-pointer hover:bg-[#dc2626]"
//                       >
//                         حذف فصل
//                       </button>
//                     )}

//                     <span className="transition-transform rotate-180">
//                       {openChapter === chIndex ? "▲" : "▼"}
//                     </span>
//                   </div>
//                 </div>

//                 {/* محتوای فصل — فقط وقتی باز باشه */}
//                 {openChapter === chIndex && (
//                   <div className="p-6 bg-white animate-chapterContent">
//                     {chapter.lessons.map((lesson, lesIndex) => (
//                       <div
//                         key={lesIndex}
//                         className="flex flex-col py-4 px-0 border-b border-dashed border-b-[#e2e8f0] last:border-none max-[768px]:grid-cols-1 max-[768px]:gap-[0.8rem]"
//                       >
//                         <div className="flex justify-between">
//                           <input
//                             type="text"
//                             placeholder="عنوان درس"
//                             value={lesson.title || ""}
//                             className="p-3.25 border-2 border-[#e2e8f0] rounded-lg w-[60%] ml-2.5"
//                             onChange={(e) =>
//                               updateLessonHandler(
//                                 chIndex,
//                                 lesIndex,
//                                 "title",
//                                 e.target.value,
//                               )
//                             }
//                           />

//                           <input
//                             type="text"
//                             placeholder="مدت زمان (مثال: 12:30)"
//                             value={lesson.duration || ""}
//                             className="p-4 border-2 border-[#e2e8f0] rounded-lg w-[25%]"
//                             onChange={(e) =>
//                               updateLessonHandler(
//                                 chIndex,
//                                 lesIndex,
//                                 "duration",
//                                 e.target.value,
//                               )
//                             }
//                           />
//                           <label className="flex items-center gap-2 whitespace-nowrap text-[15.2px]">
//                             <input
//                               type="checkbox"
//                               checked={lesson.isFree || false}
//                               onChange={(e) =>
//                                 updateLessonHandler(
//                                   chIndex,
//                                   lesIndex,
//                                   "isFree",
//                                   e.target.checked,
//                                 )
//                               }
//                             />
//                             <span> رایگان</span>
//                           </label>
//                         </div>

//                         <input
//                           type="text"
//                           placeholder="آدرس ویدئو"
//                           value={lesson.videoUrl || ""}
//                           className="p-3.25 border-2 border-[#e2e8f0] rounded-lg w-full my-2.5 focus:[direction:ltr]"
//                           onChange={(e) =>
//                             updateLessonHandler(
//                               chIndex,
//                               lesIndex,
//                               "videoUrl",
//                               e.target.value,
//                             )
//                           }
//                         />

//                         {chapter.lessons.length > 1 && (
//                           <button
//                             type="button"
//                             className="bg-[#ef4444] text-white py-2 px-4 border-none rounded-md cursor-pointer text-[16px]"
//                             onClick={() =>
//                               removeLessonHandler(chIndex, lesIndex)
//                             }
//                           >
//                             حذف
//                           </button>
//                         )}
//                       </div>
//                     ))}

//                     <button
//                       type="button"
//                       className="bg-[#10b981] text-white py-[11.2] px-6 border-none rounded-lg cursor-pointer font-semibold mt-4"
//                       onClick={() => addLessonHandler(chIndex)}
//                     >
//                       + اضافه کردن درس جدید
//                     </button>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>

//           <button
//             type="button"
//             onClick={addChapter}
//             className="bg-[#3b82f6] text-white py-4 px-8 border-none rounded-xl cursor-pointer text-lg font-bold mt-8 w-full transition-all hover:bg-[#2563eb] hover:transform hover:-translate-y-0.5"
//           >
//             + اضافه کردن فصل جدید
//           </button>
//         </div>

//         {/* دکمه ارسال */}
//         <button
//           type="button"
//           onClick={addCourseHandler}
//           disabled={loading}
//           className="bg-[#3b82f6] text-white py-4 px-8 border-none rounded-xl cursor-pointer text-lg font-bold mt-8 w-full transition-all hover:bg-[#2563eb] hover:transform hover:-translate-y-0.5"
//         >
//           {loading ? "در حال ذخیره..." : "ذخیره دوره"}
//         </button>

//         {message.text && (
//           <p
//             className={`${"mt-5 text-center text-[16px]"} ${message.type === "success" ? "text-[#28a745]" : "text-[#dc3545]"}`}
//           >
//             {message.text}
//           </p>
//         )}
//       </form>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import axios from "axios";
import toast from "react-hot-toast";

const CKEditor = dynamic(() => import("@/components/sections/CKEditor"), {
  ssr: false,
  loading: () => <p>در حال بارگذاری ویرایشگر...</p>,
});

export default function AddCourse() {
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    shortDescription: "",
    fullDescription: "<p>توضیحات کامل دوره را اینجا بنویسید...</p>",
    price: "",
    discountPrice: "",
    isFree: false,
    level: "beginner",
    status: "draft",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [openChapter, setOpenChapter] = useState(0);

  const [chapters, setChapters] = useState([
    {
      title: "",
      lessons: [
        {
          title: "",
          duration: "",
          isFree: false,
          videoUrl: "",
        },
      ],
    },
  ]);

  const formHandle = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const thumbnailHandler = (e) => {
    const file = e.target.files[0];

    if (file) {
      setThumbnail(file);
      setThumbnailPreview(URL.createObjectURL(file));
    }
  };

  const addCourseHandler = async () => {
    if (!formData.title.trim())
      return setMessage({
        text: "وارد کردن عنوان دوره الزامی می باشد",
        type: "error",
      });

    if (!formData.slug)
      return setMessage({
        text: "وارد کردن آدرس دوره الزامی می باشد",
        type: "error",
      });

    if (!formData.shortDescription)
      return setMessage({
        text: "وارد کردن توضیح کوتاه دوره الزامی می باشد",
        type: "error",
      });

    if (!formData.fullDescription)
      return setMessage({
        text: "وارد کردن توضیح کامل دوره الزامی می باشد",
        type: "error",
      });

    if (!formData.price && !formData.isFree)
      return setMessage({
        text: "تعیین قیمت و رایگان بودن دوره الزامی می باشد",
        type: "error",
      });

    if (!thumbnail)
      return setMessage({
        text: "انتخاب تصویر کاور دوره الزامی می باشد",
        type: "error",
      });

    setLoading(true);
    setMessage({ text: "", type: "" });

    const data = new FormData();

    data.append("title", formData.title);
    data.append("slug", formData.slug);
    data.append("shortDescription", formData.shortDescription);
    data.append("fullDescription", formData.fullDescription);
    data.append("price", formData.price || 0);
    data.append("discountPrice", formData.discountPrice || "");
    data.append("isFree", formData.isFree);
    data.append("level", formData.level);
    data.append("status", formData.status);

    if (thumbnail) data.append("thumbnail", thumbnail);

    data.append("chapters", JSON.stringify(chapters));

    try {
      const response = await axios.post("/api/admin/courses/add", data);

      if (response.data?.success) {
        toast.success("دوره با موفقیت اضافه شد");

        setFormData({
          title: "",
          slug: "",
          shortDescription: "",
          fullDescription: "<p>توضیحات کامل دوره را اینجا بنویسید...</p>",
          price: "",
          discountPrice: "",
          isFree: false,
          level: "beginner",
          status: "draft",
        });

        setThumbnail(null);
        setThumbnailPreview(null);

        setChapters([
          {
            title: "",
            lessons: [
              {
                title: "",
                duration: "",
                isFree: false,
                videoUrl: "",
              },
            ],
          },
        ]);

        setOpenChapter(0);
      } else {
        toast.error("خطا در ثبت دوره");
      }
    } catch (err) {
      toast.error("خطا در اتصال به سرور");
      console.log("erorr :", err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateChapterTitle = (index, field, value) => {
    setChapters((prev) =>
      prev.map((chapter, i) =>
        i === index ? { ...chapter, [field]: value } : chapter,
      ),
    );
  };

  const addChapter = () => {
    setChapters((prev) => [
      ...prev,
      {
        title: "",
        lessons: [
          {
            title: "",
            duration: "",
            isFree: false,
            videoUrl: "",
          },
        ],
      },
    ]);

    setOpenChapter(chapters.length);
  };

  const removeChapterHandler = (index) => {
    if (chapters.length > 1) {
      setChapters((prev) => prev.filter((chapter, i) => i !== index));
    }
  };

  const updateLessonHandler = (chapterIndex, lessonIndex, field, value) => {
    setChapters((prev) =>
      prev.map((chapter, i) =>
        i === chapterIndex
          ? {
              ...chapter,
              lessons: chapter.lessons.map((lesson, index) =>
                index === lessonIndex ? { ...lesson, [field]: value } : lesson,
              ),
            }
          : chapter,
      ),
    );
  };

  const addLessonHandler = (index) => {
    setChapters((prev) =>
      prev.map((chapter, i) =>
        i === index
          ? {
              ...chapter,
              lessons: [
                ...chapter.lessons,
                {
                  title: "",
                  duration: "",
                  isFree: false,
                  videoUrl: "",
                },
              ],
            }
          : chapter,
      ),
    );
  };

  const removeLessonHandler = (chapterIndex, lessonIndex) => {
    setChapters((prev) =>
      prev.map((chapter, chIndex) =>
        chIndex === chapterIndex
          ? {
              ...chapter,
              lessons: chapter.lessons.filter(
                (les, lesIndex) => lesIndex !== lessonIndex,
              ),
            }
          : chapter,
      ),
    );
  };

  return (
    <div className="w-full max-w-300 min-w-0 my-4 mx-auto p-3 sm:my-6 sm:p-5 lg:my-8 lg:p-8 bg-[#ffffff] rounded-xl addCourseContainerShadow [direction:rtl]">
      <h1 className="relative text-xl sm:text-2xl lg:text-[32px] font-bold text-[#1e293b] text-center mb-8">
        اضافه کردن دوره جدید
      </h1>

      <span className="mx-auto -mt-3 mb-3 block h-1 w-20 rounded-sm bg-linear-to-r from-[#3b82f6] to-[#8b5cf6]"></span>

      <form className="flex min-w-0 flex-col gap-7.5">
        {/* عنوان دوره */}
        <div className="flex min-w-0 flex-col gap-2">
          <label className="font-semibold text-[#334155] text-[16px]">
            عنوان دوره *
          </label>

          <input
            className="w-full min-w-0 py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-[#f8fafc] focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow"
            type="text"
            name="title"
            value={formData.title}
            onChange={formHandle}
            placeholder="مثال: آموزش کامل React از صفر تا صد"
            required
          />
        </div>

        {/* آدرس دوره */}
        <div className="flex min-w-0 flex-col gap-2">
          <label className="font-semibold text-[#334155] text-[16px]">
            آدرس URL دوره (slug)
          </label>

          <input
            className="w-full min-w-0 py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-[#f8fafc] focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow"
            type="text"
            name="slug"
            value={formData.slug}
            onChange={formHandle}
            placeholder="مثال: react-js-complete-guide"
            dir="ltr"
            style={{ textAlign: "left", direction: "ltr" }}
          />
        </div>

        {/* توضیح کوتاه */}
        <div className="flex min-w-0 flex-col gap-2">
          <label className="font-semibold text-[#334155] text-[16px]">
            توضیح کوتاه (حداکثر 300 کاراکتر)
          </label>

          <textarea
            className="w-full min-w-0 py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-[#f8fafc] focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow min-h-25 resize-y"
            name="shortDescription"
            value={formData.shortDescription}
            onChange={formHandle}
            rows="3"
            maxLength="300"
            placeholder="خلاصه‌ای از دوره برای نمایش در کارت دوره"
          />
        </div>

        {/* توضیحات کامل */}
        <div className="flex min-w-0 flex-col gap-2">
          <label className="font-semibold text-[#334155] text-[16px]">
            توضیحات کامل دوره *
          </label>

          <div className="w-full min-w-0 overflow-hidden">
            <CKEditor
              data={formData.fullDescription}
              onChange={(data) =>
                setFormData((prev) => ({
                  ...prev,
                  fullDescription: data,
                }))
              }
            />
          </div>
        </div>

        {/* قیمت و تخفیف */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          <div className="flex min-w-0 flex-col gap-2">
            <label className="font-semibold text-[#334155] text-[16px]">
              قیمت (تومان)
            </label>

            <input
              className="w-full min-w-0 py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-[#f8fafc] focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow"
              type="number"
              name="price"
              value={formData.price}
              onChange={formHandle}
              disabled={formData.isFree}
              min="0"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <label className="font-semibold text-[#334155] text-[16px]">
              قیمت با تخفیف
            </label>

            <input
              className="w-full min-w-0 py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-[#f8fafc] focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow"
              type="number"
              name="discountPrice"
              value={formData.discountPrice}
              onChange={formHandle}
              disabled={formData.isFree}
              min="0"
            />
          </div>

          <div className="flex items-center gap-3 mt-2 md:col-span-2">
            <label className="flex gap-2.5 items-center">
              <input
                className="w-4.5 h-4.5 accent-[#3b82f6]"
                type="checkbox"
                name="isFree"
                checked={formData.isFree}
                onChange={formHandle}
              />
              <span>دوره رایگان</span>
            </label>
          </div>
        </div>

        {/* سطح و وضعیت */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          <div className="flex min-w-0 flex-col gap-2">
            <label className="font-semibold text-[#334155] text-[16px]">
              سطح دوره
            </label>

            <select
              name="level"
              value={formData.level}
              onChange={formHandle}
              className="w-full min-w-0 py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-[#f8fafc] focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow"
            >
              <option value="beginner">مبتدی</option>
              <option value="intermediate">متوسط</option>
              <option value="advanced">پیشرفته</option>
            </select>
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <label className="font-semibold text-[#334155] text-[16px]">
              وضعیت انتشار
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={formHandle}
              className="w-full min-w-0 py-3 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px] transition-all bg-[#f8fafc] focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow"
            >
              <option value="draft">پیش‌نویس</option>
              <option value="published">منتشر شده</option>
              <option value="coming-soon">به زودی</option>
            </select>
          </div>
        </div>

        {/* تصویر کاور */}
        <div className="flex min-w-0 flex-col gap-2">
          <label className="font-semibold text-[#334155] text-[16px]">
            تصویر کاور دوره *
          </label>

          <input
            type="file"
            accept="image/*"
            required
            className="w-full min-w-0 py-3 px-3 sm:px-4 border-2 border-[#e2e8f0] rounded-lg text-sm sm:text-[16px] transition-all bg-white cursor-pointer focus:outline-none focus:border-[#3b82f6] focus:bg-[#ffffff] focus:addCoursInputsShadow"
            onChange={thumbnailHandler}
          />

          {thumbnailPreview && (
            <div className="mt-4 text-center">
              <Image
                src={thumbnailPreview}
                alt="پیش‌نمایش"
                width={300}
                height={200}
                className="w-full max-w-75 h-auto mx-auto rounded-[10px] object-cover thumbnailShadow max-h-75"
              />
            </div>
          )}
        </div>

        {/* فصل ها و درس ها */}

        {/* ایجاد منو آکاردئون فصل ها */}
        <div className="bg-[#f8fafc] p-8 rounded-2xl border-2 border-dashed border-[#cbd5e1] mt-8 max-[768px]:p-3">
          <h3 className="text-[25.6px] font-bold text-[#1e293b] mb-6 max-[768px]:text-xl">
            فصل ها و دوره ها
          </h3>

          <div className="flex flex-col gap-4 min-w-0">
            {chapters.map((chapter, chIndex) => (
              <div
                key={chIndex}
                className={`bg-white rounded-xl chapterItemShadow overflow-hidden transition-all min-w-0 ${
                  openChapter === chIndex
                    ? "chapterItemOpenShadow border-2 border-[#3b82f6]"
                    : ""
                }`}
              >
                {/* هدر فصل */}
                <div
                  className="p-6 bg-[#f1f5f9] cursor-pointer flex gap-5 justify-between items-center transition-[background] duration-300 hover:bg-[#e2e8f0] max-[768px]:flex-col max-[768px]:items-stretch max-[768px]:gap-3 max-[768px]:p-4"
                  onClick={() =>
                    setOpenChapter(openChapter === chIndex ? null : chIndex)
                  }
                >
                  <div className="flex items-center gap-4 flex-1 min-w-0 max-[768px]:flex-col max-[768px]:items-start">
                    <span className="font-bold text-[#3b82f6] text-[17.6px] shrink-0">
                      فصل {chIndex + 1}
                    </span>

                    <input
                      type="text"
                      placeholder="عنوان فصل را وارد کنید"
                      value={chapter.title || ""}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) =>
                        updateChapterTitle(chIndex, "title", e.target.value)
                      }
                      className="flex-1 w-full min-w-0 p-3.25 border-2 border-transparent rounded-lg text-[17.6px] bg-white focus:outline-none focus:border-[#3b82f6]"
                    />
                  </div>

                  <div
                    className="flex items-[normal] gap-4 shrink-0 max-[768px]:mt-2 max-[768px]:w-full max-[768px]:justify-between max-[768px]:items-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-[#64748b] text-[16px]">
                      {chapter.lessons.length} درس
                    </span>

                    {chapters.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeChapterHandler(chIndex)}
                        className="bg-[#ef4444] text-white py-2 px-4 border-none rounded-md text-[16px] cursor-pointer hover:bg-[#dc2626]"
                      >
                        حذف فصل
                      </button>
                    )}

                    <span
                      className="transition-transform rotate-180 cursor-pointer"
                      onClick={() =>
                        setOpenChapter(openChapter === chIndex ? null : chIndex)
                      }
                    >
                      {openChapter === chIndex ? "▲" : "▼"}
                    </span>
                  </div>
                </div>

                {/* محتوای فصل */}
                {openChapter === chIndex && (
                  <div className="p-6 bg-white animate-chapterContent max-[768px]:p-3">
                    {chapter.lessons.map((lesson, lesIndex) => (
                      <div
                        key={lesIndex}
                        className="flex flex-col py-4 px-0 border-b border-dashed border-b-[#e2e8f0] last:border-none min-w-0"
                      >
                        {/* عنوان، مدت زمان و رایگان */}
                        <div className="flex justify-between items-center gap-3 min-w-0 max-[768px]:flex-col max-[768px]:items-stretch">
                          <input
                            type="text"
                            placeholder="عنوان درس"
                            value={lesson.title || ""}
                            className="p-3.25 border-2 border-[#e2e8f0] rounded-lg w-[60%] min-w-0 ml-2.5 max-[768px]:w-full max-[768px]:ml-0"
                            onChange={(e) =>
                              updateLessonHandler(
                                chIndex,
                                lesIndex,
                                "title",
                                e.target.value,
                              )
                            }
                          />

                          <input
                            type="text"
                            placeholder="مدت زمان (مثال: 12:30)"
                            value={lesson.duration || ""}
                            className="p-4 border-2 border-[#e2e8f0] rounded-lg w-[25%] min-w-0 max-[768px]:w-full"
                            onChange={(e) =>
                              updateLessonHandler(
                                chIndex,
                                lesIndex,
                                "duration",
                                e.target.value,
                              )
                            }
                          />

                          <label className="flex items-center gap-2 whitespace-nowrap text-[15.2px] max-[768px]:self-start">
                            <input
                              type="checkbox"
                              checked={lesson.isFree || false}
                              onChange={(e) =>
                                updateLessonHandler(
                                  chIndex,
                                  lesIndex,
                                  "isFree",
                                  e.target.checked,
                                )
                              }
                            />
                            <span>رایگان</span>
                          </label>
                        </div>

                        {/* آدرس ویدئو */}
                        <input
                          type="text"
                          placeholder="آدرس ویدئو"
                          value={lesson.videoUrl || ""}
                          className="p-3.25 border-2 border-[#e2e8f0] rounded-lg w-full min-w-0 my-2.5 focus:[direction:ltr]"
                          onChange={(e) =>
                            updateLessonHandler(
                              chIndex,
                              lesIndex,
                              "videoUrl",
                              e.target.value,
                            )
                          }
                        />

                        {chapter.lessons.length > 1 && (
                          <button
                            type="button"
                            className="bg-[#ef4444] text-white py-2 px-4 border-none rounded-md cursor-pointer text-[16px] max-[768px]:w-full"
                            onClick={() =>
                              removeLessonHandler(chIndex, lesIndex)
                            }
                          >
                            حذف
                          </button>
                        )}
                      </div>
                    ))}

                    <button
                      type="button"
                      className="bg-[#10b981] text-white py-[11.2] px-6 border-none rounded-lg cursor-pointer font-semibold mt-4 max-[768px]:w-full"
                      onClick={() => addLessonHandler(chIndex)}
                    >
                      + اضافه کردن درس جدید
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addChapter}
            className="bg-[#3b82f6] text-white py-4 px-8 border-none rounded-xl cursor-pointer text-lg font-bold mt-8 w-full transition-all hover:bg-[#2563eb] hover:transform hover:-translate-y-0.5"
          >
            + اضافه کردن فصل جدید
          </button>
        </div>

        {/* دکمه ذخیره */}
        <button
          type="button"
          onClick={addCourseHandler}
          disabled={loading}
          className="bg-[#3b82f6] text-white py-3 sm:py-4 px-4 sm:px-8 border-none rounded-xl cursor-pointer text-base sm:text-lg font-bold mt-4 sm:mt-8 w-full transition-all hover:bg-[#2563eb] hover:transform hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "در حال ذخیره..." : "ذخیره دوره"}
        </button>

        {message.text && (
          <p
            className={`mt-5 text-center text-[16px] ${
              message.type === "success" ? "text-[#28a745]" : "text-[#dc3545]"
            }`}
          >
            {message.text}
          </p>
        )}
      </form>
    </div>
  );
}
