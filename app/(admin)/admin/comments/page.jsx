// "use client";

// import axios from "axios";
// import Link from "next/link";
// import { useState, useEffect } from "react";

// const Comments = () => {
//   const [comments, setComments] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState({ text: "", type: "" });
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterStatus, setFilterStatus] = useState("all");

//   // حالت مودال پاسخ
//   const [isReplyModalOpen, setIsReplyModalOpen] = useState(false);
//   const [replyingToComment, setReplyingToComment] = useState(null);
//   const [replyText, setReplyText] = useState("");
//   const [replyLoading, setReplyLoading] = useState(false);

//   //   pagination
//   const [page, setPage] = useState(1);
//   const [totalComments, setTotalComments] = useState(0);
//   const totalPages = Math.ceil(totalComments / 5);

//   const fetchComments = async () => {
//     try {
//       const res = await fetch(`/api/admin/comments?page=${page}`);
//       if (!res.ok) {
//         console.error("Status:", res.status);
//         console.error("Response:", data);
//         throw new Error(data.message || "خطا در دریافت کامنت‌ها");
//       }
//       const data = await res.json();
//       setComments(data.comments || []);
//       setTotalComments(data.total);
//     } catch (err) {
//       setMessage({ text: "خطا در بارگذاری کامنت‌ها", type: "error" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchComments();
//   }, [page]);

//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString("fa-IR", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   const openReplyModal = (comment) => {
//     setIsReplyModalOpen(true);
//     setReplyingToComment(comment);
//     setReplyText("");
//   };

//   const closeReplyModal = () => {
//     setIsReplyModalOpen(false);
//     setReplyingToComment(null);
//     setReplyText("");
//   };

//   const handleAdminReply = async () => {
//     setReplyLoading(true);
//     try {
//       const response = await axios.post(
//         `/api/admin/comments/${replyingToComment._id}/reply`,
//         { text: replyText.trim() },
//       );
//       if (response.data?.success) {
//         await fetchComments();
//         setMessage({ text: "پاسخ با موفقیت ارسال شد", type: "success" });
//         closeReplyModal();
//       } else {
//         setMessage({ text: "خطا در ارسال پاسخ", type: "error" });
//       }
//     } catch (err) {
//       console.log("خطای رخ داده :", err.message);

//       setMessage({ text: "خطای سرور", type: "error" });
//     } finally {
//       setReplyLoading(false);
//     }
//   };

//   const handleApprove = async (commentId, currentStatus) => {
//     const newStatus = !currentStatus;

//     try {
//       const response = await axios.patch(
//         `/api/admin/comments/${commentId}/approve`,
//         { isApproved: newStatus },
//       );

//       if (response.data?.success) {
//         setComments((prev) =>
//           prev.map((comment) =>
//             comment._id === commentId
//               ? { ...comment, isApproved: newStatus }
//               : comment,
//           ),
//         );
//       }

//       setMessage({
//         text: `کامنت ${newStatus ? "تأیید" : "رد"} شد`,
//         type: "success",
//       });
//     } catch (err) {
//       setMessage({ text: "خطا در عملیات", type: "error" });
//     }
//   };

//   const handleDelete = async (commentId) => {
//     if (!confirm("آیا مطمئن هستید که می‌خواهید این کامنت را حذف کنید؟")) return;

//     try {
//       const response = await axios.delete(
//         `api/admin/comments/${commentId}/delete`,
//       );

//       if (response.data?.success) {
//         setComments((prev) =>
//           prev.filter((comment) => comment._id !== commentId),
//         );
//         setMessage({ text: "کامنت با موفقیت حذف شد", type: "success" });
//       }
//     } catch (err) {
//       setMessage({ text: "خطای سرور", type: "error" });
//     }
//   };

//   if (loading) return <p>در حال بارگذاری...</p>;

//   return (
//     <div className="max-w-350 my-8 mx-auto py-8 px-3 bg-[#ffffff] rounded-xl courseContainerShadow [direction:rtl]">
//       <div className="flex justify-between items-center mb-8 max-[768px]:flex-col max-[768px]:gap-4 max-[768px]:items-stretch">
//         <h1 className="text-[32px] font-bold text-[#1e293b]">
//           مدیریت نظرات کاربران
//         </h1>
//       </div>

//       <div className="mb-6">
//         <input
//           type="text"
//           placeholder="جستجو در متن، کاربر یا دوره..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="w-full max-w-100 py-[12.8px] px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px]"
//         />

//         <select
//           value={filterStatus}
//           onChange={(e) => setFilterStatus(e.target.value)}
//           className="py-3.25 px-4 border-2 border-[#e2e8f0] rounded-lg bg-white text-[16px]"
//         >
//           <option value="all">همه کامنت‌ها</option>
//           <option value="approved">تأیید شده</option>
//           <option value="pending">در انتظار تأیید</option>
//         </select>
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

//       {comments.length === 0 ? (
//         <p className="text-center p-12 text-[#64748b] text-[19.2px]">
//           هیچ کامنتی یافت نشد.
//         </p>
//       ) : (
//         <div className="overflow-x-auto rounded-[10px] tableShadow">
//           <table className="w-full border-collapse bg-white">
//             <thead>
//               <tr className="hover:bg-[rgba(161,159,159,0.128)]">
//                 <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                   کاربر
//                 </th>
//                 <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                   دوره
//                 </th>
//                 <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                   متن نظر
//                 </th>
//                 <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                   وضعیت
//                 </th>
//                 <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                   تاریخ
//                 </th>
//                 <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                   عملیات
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {comments.map((comment) => (
//                 <tr
//                   key={comment._id}
//                   className="hover:bg-[rgba(161,159,159,0.128)]"
//                 >
//                   <td className="max-w-fit p-4 align-middle max-[768px]:px-2 max-[768px]:py-[0.8rem] max-[768px]:text-[0.9rem]">
//                     <div className="flex items-center gap-4">
//                       <div className="w-12.5 h-12.5 rounded-[50%] overflow-hidden border-2 border-[#e2e8f0]">
//                         {comment.user?.avatar ? (
//                           <Image
//                             src={comment.user.avatar}
//                             alt={comment.user.name}
//                             width={40}
//                             height={40}
//                             className="w-full h-full object-cover"
//                           />
//                         ) : (
//                           <div className="w-full h-full bg-[#3b82f6] text-white flex justify-center items-center font-bold text-[19.2px]">
//                             {comment.user?.name?.[0] || "ک"}
//                           </div>
//                         )}
//                       </div>
//                       <div>
//                         <p className="text-[#1e293b] font-semibold">
//                           {comment.user?.name || "ناشناس"}
//                         </p>
//                         <p className="text-[#64748b] text-[14.4px] m-0">
//                           {comment.user?.phone}
//                         </p>
//                       </div>
//                     </div>
//                   </td>

//                   <td>
//                     <Link
//                       href={`/course/${comment.course?.slug}`}
//                       className="text-[#3b82f6] font-semibold hover:underline"
//                     >
//                       {comment.course?.title.length > 25
//                         ? comment.course.title.substring(0, 25)
//                         : comment.course.title}
//                     </Link>
//                   </td>

//                   <td className="max-w-100">
//                     <p className="m-0 wrap-break-word leading-6.5">
//                       {comment.text.length > 20
//                         ? `${comment.text.substring(0, 20)}...`
//                         : comment.text}
//                     </p>
//                   </td>

//                   <td>
//                     <span
//                       className={`py-1.75 px-3.25 rounded-[20px] text-[14.4px] font-medium ${
//                         comment.isApproved
//                           ? "bg-[#d1fae5] text-[#065f46]"
//                           : "bg-[#fee2e2] text-[#991b1b]"
//                       }`}
//                     >
//                       {comment.isApproved ? "تأیید شده" : "در انتظار"}
//                     </span>
//                   </td>

//                   <td dir="ltr">{formatDate(comment.createdAt)}</td>

//                   <td className="flex justify-center gap-2.5 flex-wrap mt-6 max-[768px]:flex-col px-1">
//                     <button
//                       onClick={() => openReplyModal(comment)}
//                       className="bg-[#8b5cf6] text-white py-2 px-4 rounded-md cursor-pointer text-[14.4px] transition-[background] duration-300"
//                     >
//                       پاسخ دادن
//                     </button>

//                     <button
//                       onClick={() =>
//                         handleApprove(comment._id, comment.isApproved)
//                       }
//                       className={
//                         comment.isApproved
//                           ? "bg-[#f59e0b] text-white py-2 px-4 rounded-md cursor-pointer text-[14.4px]"
//                           : "bg-[#10b981] text-white py-2 px-4 rounded-md cursor-pointer text-[14.4px]"
//                       }
//                     >
//                       {comment.isApproved ? "رد" : "تأیید"}
//                     </button>

//                     <button
//                       onClick={() => handleDelete(comment._id)}
//                       className="bg-[#ef4444] text-white py-2 px-4 rounded-md cursor-pointer text-[14.4px]"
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

//       {/* مودال پاسخ ادمین */}
//       {isReplyModalOpen && replyingToComment && (
//         <div
//           className="fixed top-0 left-0 right-0 bottom-0 bg-[rgba(0,0,0,0.6)] flex justify-center items-center z-1000 modalShadow"
//           onClick={closeReplyModal}
//         >
//           <div
//             className="bg-white w-[90%] max-w-162.5 rounded-2xl modalShadow overflow-hidden max-h-[90vh] flex flex-col animate-slideUp"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="py-6 px-8 bg-[#f8fafc] border-b border-[#e2e8f0] flex justify-between items-center shrink-0">
//               <h3 className="m-0 text-[25.6px] font-bold text-[#1e293b]">
//                 پاسخ به نظر کاربر: {replyingToComment.user?.name || "ناشناس"}
//               </h3>
//               <button
//                 onClick={closeReplyModal}
//                 className="bg-none text-[40px] text-[#64748b] cursor-pointer w-10 h-10 flex justify-center items-center rounded-[50%] transition-all duration-300 hover:bg-[#fee2e2] hover:text-[#ef4444]"
//               >
//                 ×
//               </button>
//             </div>

//             <div className="p-8 flex-1 overflow-y-auto flex flex-col gap-6">
//               <div className="bg-[#f1f5f9] p-6 rounded-xl border-r-5 border-[#8b5cf6]">
//                 <p>
//                   <strong className="text-[#1e293b] font-semibold">
//                     نظر اصلی:
//                   </strong>
//                 </p>
//                 <p>{replyingToComment.text}</p>
//               </div>

//               <textarea
//                 value={replyText}
//                 onChange={(e) => setReplyText(e.target.value)}
//                 placeholder="پاسخ خود را بنویسید..."
//                 rows="6"
//                 className="w-full p-[19.2px] border-2 border-[#e2e8f0] rounded-xl text-[17.6px] resize-y min-h-45 font-[inherit] transition-[border-color] duration-300 focus:outline-none focus:border-[#3b82f6] focus:modalTextareaShadow"
//               />

//               <div className="flex justify-end gap-4 mt-auto py-6 px-8 bg-[#f8fafc] border-t border-[#e2e8f0] shrink-0">
//                 <button
//                   onClick={closeReplyModal}
//                   className="bg-[#e2e8f0] text-[#334155] py-3.75 px-7.5 rounded-[50px] cursor-pointer font-semibold transition-[background] duration-300 hover:bg-[#cbd5e1]"
//                 >
//                   لغو
//                 </button>
//                 <button
//                   onClick={handleAdminReply}
//                   disabled={replyLoading}
//                   className="bg-linear-to-r from-blue-500 to-violet-500 text-white py-3.75 px-8 rounded-[50px] cursor-pointer font-semibold transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed enabled:hover:-translate-y-0.5 hover:enabled:shadow-[0_8px_20px_rgba(59,130,246,0.3)]"
//                 >
//                   {replyLoading ? "در حال ارسال..." : "ارسال پاسخ"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* pagination */}
//       <div className="flex items-center justify-center mt-13 gap-2.5">
//         <button
//           onClick={() => setPage((page) => page + 1)}
//           disabled={page == totalPages}
//           className="border border-gray-300 py-1.25 px-2.5 rounded-md bg-[#3b82f6] text-white cursor-pointer"
//         >
//           بعدی
//         </button>
//         <span>
//           صفحه {page} از {totalPages}
//         </span>
//         <button
//           onClick={() => setPage((page) => page - 1)}
//           disabled={page == 1}
//           className="border border-gray-300 py-1.25 px-2.5 rounded-md bg-[#3b82f6] text-white disabled:opacity-70 disabled:bg-gray-200 disabled:border-gray-400 enabled:cursor-pointer disabled:text-inherit disabled:cursor-not-allowed"
//         >
//           قبلی
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Comments;

"use client";

import axios from "axios";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const Comments = () => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // حالت مودال پاسخ
  const [isReplyModalOpen, setIsReplyModalOpen] = useState(false);
  const [replyingToComment, setReplyingToComment] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [replyLoading, setReplyLoading] = useState(false);

  // Pagination
  const [page, setPage] = useState(1);
  const [totalComments, setTotalComments] = useState(0);
  const totalPages = Math.ceil(totalComments / 5);

  const fetchComments = async () => {
    setLoading(true);

    try {
      const res = await fetch(`/api/admin/comments?page=${page}`);
      const data = await res.json();

      if (!res.ok) {
        console.error("Status:", res.status);
        console.error("Response:", data);
        throw new Error(data.message || "خطا در دریافت کامنت‌ها");
      }

      setComments(data.comments || []);
      setTotalComments(data.total);
    } catch (err) {
      setMessage({ text: "خطا در بارگذاری کامنت‌ها", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [page]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const openReplyModal = (comment) => {
    setIsReplyModalOpen(true);
    setReplyingToComment(comment);
    setReplyText("");
  };

  const closeReplyModal = () => {
    setIsReplyModalOpen(false);
    setReplyingToComment(null);
    setReplyText("");
  };

  const handleAdminReply = async () => {
    setReplyLoading(true);

    try {
      const response = await axios.post(
        `/api/admin/comments/${replyingToComment._id}/reply`,
        { text: replyText.trim() },
      );

      if (response.data?.success) {
        await fetchComments();
        setMessage({ text: "پاسخ با موفقیت ارسال شد", type: "success" });
        closeReplyModal();
      } else {
        setMessage({ text: "خطا در ارسال پاسخ", type: "error" });
      }
    } catch (err) {
      console.log("خطای رخ داده :", err.message);
      setMessage({ text: "خطای سرور", type: "error" });
    } finally {
      setReplyLoading(false);
    }
  };

  const handleApprove = async (commentId, currentStatus) => {
    const newStatus = !currentStatus;

    try {
      const response = await axios.patch(
        `/api/admin/comments/${commentId}/approve`,
        { isApproved: newStatus },
      );

      if (response.data?.success) {
        setComments((prev) =>
          prev.map((comment) =>
            comment._id === commentId
              ? { ...comment, isApproved: newStatus }
              : comment,
          ),
        );

        setMessage({
          text: `کامنت ${newStatus ? "تأیید" : "رد"} شد`,
          type: "success",
        });
      }
    } catch (err) {
      setMessage({ text: "خطا در عملیات", type: "error" });
    }
  };

  const handleDelete = async (commentId) => {
    if (!confirm("آیا مطمئن هستید که می‌خواهید این کامنت را حذف کنید؟")) return;

    try {
      const response = await axios.delete(
        `api/admin/comments/${commentId}/delete`,
      );

      if (response.data?.success) {
        setComments((prev) =>
          prev.filter((comment) => comment._id !== commentId),
        );
        setMessage({ text: "کامنت با موفقیت حذف شد", type: "success" });
      }
    } catch (err) {
      setMessage({ text: "خطای سرور", type: "error" });
    }
  };

  if (loading) return <p>در حال بارگذاری...</p>;

  return (
    <div className="w-full min-w-0 max-w-350 my-8 mx-auto py-8 px-3 bg-[#ffffff] rounded-xl courseContainerShadow [direction:rtl]">
      {/* عنوان صفحه */}
      <div className="flex justify-between items-center mb-8 max-[767px]:flex-col max-[767px]:gap-4 max-[767px]:items-stretch">
        <h1 className="text-[32px] font-bold text-[#1e293b]">
          مدیریت نظرات کاربران
        </h1>
      </div>

      {/* جستجو و فیلتر */}
      <div className="mb-6 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="جستجو در متن، کاربر یا دوره..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-100 py-[12.8px] px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px]"
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="w-full sm:w-auto py-3.25 px-4 border-2 border-[#e2e8f0] rounded-lg bg-white text-[16px]"
        >
          <option value="all">همه کامنت‌ها</option>
          <option value="approved">تأیید شده</option>
          <option value="pending">در انتظار تأیید</option>
        </select>
      </div>

      {/* پیام */}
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

      {comments.length === 0 ? (
        <p className="text-center p-12 text-[#64748b] text-[19.2px]">
          هیچ کامنتی یافت نشد.
        </p>
      ) : (
        <>
          {/* کارت‌ها: موبایل و تبلت تک‌ستونه، lg دوستونه */}
          <div className="xl:hidden grid grid-cols-1 lg:grid-cols-2 gap-4">
            {comments.map((comment) => (
              <div
                key={comment._id}
                className="min-w-0 p-4 rounded-[10px] tableShadow border border-[#e2e8f0] flex flex-col gap-4"
              >
                {/* اطلاعات کاربر */}
                <div className="flex items-center gap-3">
                  <div className="w-12.5 h-12.5 shrink-0 rounded-full overflow-hidden border-2 border-[#e2e8f0]">
                    {comment.user?.avatar ? (
                      <Image
                        src={comment.user.avatar}
                        alt={comment.user.name || "کاربر"}
                        width={50}
                        height={50}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#3b82f6] text-white flex justify-center items-center font-bold text-[19.2px]">
                        {comment.user?.name?.[0] || "ک"}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="text-[#1e293b] font-semibold">
                      {comment.user?.name || "ناشناس"}
                    </p>
                    <p className="text-[#64748b] text-[14.4px] m-0">
                      {comment.user?.phone}
                    </p>
                  </div>
                </div>

                {/* دوره */}
                <div className="min-w-0">
                  <p className="text-[#64748b] text-sm mb-1">دوره:</p>
                  <Link
                    href={`/course/${comment.course?.slug}`}
                    className="text-[#3b82f6] font-semibold hover:underline"
                  >
                    {comment.course?.title || "دوره نامشخص"}
                  </Link>
                </div>

                {/* متن نظر */}
                <div className="min-w-0">
                  <p className="text-[#64748b] text-sm mb-1">متن نظر:</p>
                  <p className="m-0 wrap-break-word leading-6.5 text-[#1e293b]">
                    {comment.text}
                  </p>
                </div>

                {/* وضعیت و تاریخ */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`inline-flex whitespace-nowrap py-1.75 px-3.25 rounded-[20px] text-[14.4px] font-medium ${
                      comment.isApproved
                        ? "bg-[#d1fae5] text-[#065f46]"
                        : "bg-[#fee2e2] text-[#991b1b]"
                    }`}
                  >
                    {comment.isApproved ? "تأیید شده" : "در انتظار"}
                  </span>

                  <span className="text-[#64748b] text-sm" dir="ltr">
                    {formatDate(comment.createdAt)}
                  </span>
                </div>

                {/* عملیات */}
                <div className="flex flex-wrap gap-2 border-t border-[#e2e8f0] pt-4">
                  <button
                    onClick={() => openReplyModal(comment)}
                    className="flex-1 bg-[#8b5cf6] text-white py-2 px-3 rounded-md cursor-pointer text-[14.4px] transition-[background] duration-300"
                  >
                    پاسخ دادن
                  </button>

                  <button
                    onClick={() =>
                      handleApprove(comment._id, comment.isApproved)
                    }
                    className={`flex-1 text-white py-2 px-3 rounded-md cursor-pointer text-[14.4px] ${
                      comment.isApproved ? "bg-[#f59e0b]" : "bg-[#10b981]"
                    }`}
                  >
                    {comment.isApproved ? "رد" : "تأیید"}
                  </button>

                  <button
                    onClick={() => handleDelete(comment._id)}
                    className="flex-1 bg-[#ef4444] text-white py-2 px-3 rounded-md cursor-pointer text-[14.4px]"
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* جدول: فقط xl به بالا، بدون اسکرول افقی */}
          <div className="hidden xl:block w-full min-w-0 rounded-[10px] tableShadow">
            <table className="w-full border-collapse table-fixed bg-white">
              <colgroup>
                <col className="w-[19%]" />
                <col className="w-[14%]" />
                <col className="w-[16%]" />
                <col className="w-[12%]" />
                <col className="w-[17%]" />
                <col className="w-[22%]" />
              </colgroup>

              <thead>
                <tr className="hover:bg-[rgba(161,159,159,0.128)]">
                  <th className="bg-[#f1f5f9] p-3 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] whitespace-nowrap">
                    کاربر
                  </th>
                  <th className="bg-[#f1f5f9] p-3 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] whitespace-nowrap">
                    دوره
                  </th>
                  <th className="bg-[#f1f5f9] p-3 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] whitespace-nowrap">
                    متن نظر
                  </th>
                  <th className="bg-[#f1f5f9] p-3 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] whitespace-nowrap">
                    وضعیت
                  </th>
                  <th className="bg-[#f1f5f9] p-3 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] whitespace-nowrap">
                    تاریخ
                  </th>
                  <th className="bg-[#f1f5f9] p-3 text-center font-semibold text-[#334155] border-b-2 border-[#e2e8f0] whitespace-nowrap">
                    عملیات
                  </th>
                </tr>
              </thead>

              <tbody>
                {comments.map((comment) => (
                  <tr
                    key={comment._id}
                    className="hover:bg-[rgba(161,159,159,0.128)]"
                  >
                    {/* کاربر */}
                    <td className="p-3 align-middle overflow-hidden">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-10 h-10 shrink-0 rounded-full overflow-hidden border-2 border-[#e2e8f0]">
                          {comment.user?.avatar ? (
                            <Image
                              src={comment.user.avatar}
                              alt={comment.user.name || "کاربر"}
                              width={40}
                              height={40}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-[#3b82f6] text-white flex justify-center items-center font-bold">
                              {comment.user?.name?.[0] || "ک"}
                            </div>
                          )}
                        </div>

                        <div className="min-w-0 overflow-hidden">
                          <p className="text-[#1e293b] font-semibold truncate">
                            {comment.user?.name || "ناشناس"}
                          </p>
                          <p className="text-[#64748b] text-[14.4px] m-0 truncate">
                            {comment.user?.phone}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* دوره */}
                    <td className="p-3 text-center overflow-hidden">
                      <Link
                        href={`/course/${comment.course?.slug}`}
                        className="block text-[#3b82f6] font-semibold truncate hover:underline"
                        title={comment.course?.title || ""}
                      >
                        {comment.course?.title || "دوره نامشخص"}
                      </Link>
                    </td>

                    {/* متن نظر */}
                    <td className="p-3 overflow-hidden">
                      <p
                        className="m-0 truncate leading-6.5"
                        title={comment.text || ""}
                      >
                        {comment.text}
                      </p>
                    </td>

                    {/* وضعیت */}
                    <td className="p-3 text-center overflow-hidden">
                      <span
                        className={`inline-flex items-center justify-center whitespace-nowrap py-1.75 px-2 rounded-[20px] text-[13px] font-medium ${
                          comment.isApproved
                            ? "bg-[#d1fae5] text-[#065f46]"
                            : "bg-[#fee2e2] text-[#991b1b]"
                        }`}
                      >
                        {comment.isApproved ? "تأیید شده" : "در انتظار"}
                      </span>
                    </td>

                    {/* تاریخ */}
                    <td
                      className="p-3 text-center whitespace-nowrap text-[13px]"
                      dir="ltr"
                    >
                      {formatDate(comment.createdAt)}
                    </td>

                    {/* عملیات */}
                    <td className="p-3 overflow-hidden">
                      <div className="flex flex-col items-stretch gap-1.5">
                        <button
                          onClick={() => openReplyModal(comment)}
                          className="bg-[#8b5cf6] text-white py-1.5 px-2 rounded-md cursor-pointer text-[13px] transition-[background] duration-300 whitespace-nowrap"
                        >
                          پاسخ دادن
                        </button>

                        <button
                          onClick={() =>
                            handleApprove(comment._id, comment.isApproved)
                          }
                          className={`text-white py-1.5 px-2 rounded-md cursor-pointer text-[13px] whitespace-nowrap ${
                            comment.isApproved ? "bg-[#f59e0b]" : "bg-[#10b981]"
                          }`}
                        >
                          {comment.isApproved ? "رد" : "تأیید"}
                        </button>

                        <button
                          onClick={() => handleDelete(comment._id)}
                          className="bg-[#ef4444] text-white py-1.5 px-2 rounded-md cursor-pointer text-[13px] whitespace-nowrap"
                        >
                          حذف
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* مودال پاسخ ادمین */}
      {isReplyModalOpen && replyingToComment && (
        <div
          className="fixed inset-0 bg-[rgba(0,0,0,0.6)] flex justify-center items-center z-1000 modalShadow p-3 sm:p-5"
          onClick={closeReplyModal}
        >
          <div
            className="bg-white w-full max-w-162.5 rounded-2xl modalShadow overflow-hidden max-h-[90vh] flex flex-col animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* هدر مودال */}
            <div className="py-4 px-4 sm:py-6 sm:px-8 bg-[#f8fafc] border-b border-[#e2e8f0] flex justify-between items-center shrink-0 gap-3">
              <h3 className="m-0 text-lg sm:text-[25.6px] font-bold text-[#1e293b]">
                پاسخ به نظر کاربر: {replyingToComment.user?.name || "ناشناس"}
              </h3>

              <button
                onClick={closeReplyModal}
                className="bg-transparent text-[40px] text-[#64748b] cursor-pointer w-10 h-10 shrink-0 flex justify-center items-center rounded-full transition-all duration-300 hover:bg-[#fee2e2] hover:text-[#ef4444]"
              >
                ×
              </button>
            </div>

            {/* محتوای مودال */}
            <div className="p-4 sm:p-8 flex-1 overflow-y-auto flex flex-col gap-6">
              <div className="bg-[#f1f5f9] p-4 sm:p-6 rounded-xl border-r-5 border-[#8b5cf6]">
                <p>
                  <strong className="text-[#1e293b] font-semibold">
                    نظر اصلی:
                  </strong>
                </p>
                <p className="wrap-break-word">{replyingToComment.text}</p>
              </div>

              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="پاسخ خود را بنویسید..."
                rows="6"
                className="w-full p-4 sm:p-[19.2px] border-2 border-[#e2e8f0] rounded-xl text-[17.6px] resize-y min-h-45 font-[inherit] transition-[border-color] duration-300 focus:outline-none focus:border-[#3b82f6] focus:modalTextareaShadow"
              />
            </div>

            {/* دکمه‌های مودال */}
            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 sm:gap-4 py-4 px-4 sm:py-6 sm:px-8 bg-[#f8fafc] border-t border-[#e2e8f0] shrink-0">
              <button
                onClick={closeReplyModal}
                className="bg-[#e2e8f0] text-[#334155] py-3.75 px-7.5 rounded-[50px] cursor-pointer font-semibold transition-[background] duration-300 hover:bg-[#cbd5e1]"
              >
                لغو
              </button>

              <button
                onClick={handleAdminReply}
                disabled={replyLoading}
                className="bg-linear-to-r from-blue-500 to-violet-500 text-white py-3.75 px-8 rounded-[50px] cursor-pointer font-semibold transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed enabled:hover:-translate-y-0.5 hover:enabled:shadow-[0_8px_20px_rgba(59,130,246,0.3)]"
              >
                {replyLoading ? "در حال ارسال..." : "ارسال پاسخ"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-center mt-13 gap-2.5">
        <button
          onClick={() => setPage((page) => page + 1)}
          disabled={page === totalPages || totalPages === 0}
          className="border border-gray-300 py-1.25 px-2.5 rounded-md bg-[#3b82f6] text-white cursor-pointer disabled:opacity-70 disabled:bg-gray-200 disabled:border-gray-400 disabled:text-inherit disabled:cursor-not-allowed"
        >
          بعدی
        </button>

        <span className="text-sm sm:text-base">
          صفحه {page} از {totalPages}
        </span>

        <button
          onClick={() => setPage((page) => page - 1)}
          disabled={page === 1}
          className="border border-gray-300 py-1.25 px-2.5 rounded-md bg-[#3b82f6] text-white disabled:opacity-70 disabled:bg-gray-200 disabled:border-gray-400 enabled:cursor-pointer disabled:text-inherit disabled:cursor-not-allowed"
        >
          قبلی
        </button>
      </div>
    </div>
  );
};

export default Comments;
