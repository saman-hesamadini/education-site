"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import Image from "next/image";

const CourseComments = ({ course, comments = [] }) => {
  const { user } = useAuth();
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  // const [comments, setComments] = useState([]);

  const openModal = () => {
    if (!user) {
      router.push("/auth");
      return;
    }
    setIsModalOpen(true);
    setMessage({ text: "", type: "" });
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCommentText("");
    setMessage({ text: "", type: "" });
  };

  const handleSubmitComment = async (e) => {
    e.preventDefault();

    if (!commentText.trim() || commentText.length < 10) {
      setMessage({ text: "حداقل باید 10 کارکتر وارد کنید", type: "error" });
    }

    setLoading(true);

    try {
      const response = await axios.post(`/api/courses/${course.slug}/comment`, {
        text: commentText.trim(),
      });
      if (response.data?.success) {
        setCommentText("");
        setMessage({
          text: "نظر شما با موفقیت ارسال شد و پس از تأیید نمایش داده می‌شود.",
          type: "success",
        });
        setTimeout(() => closeModal(), 3000);
      } else {
        setMessage({
          text: result.message || "خطا در ارسال نظر",
          type: "error",
        });
      }
    } catch (err) {
      console.log("علت خطا :", err.message);

      setMessage({ text: "خطای ارتباط با سرور", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  // طریقه صحیح فرمت ساعت و تاریخ
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  //گروه بندی : کامنت اصلی
  const parentComment = comments.filter((comment) => !comment.parentComment);

  // نقشه پاسخ‌ها (replyMap)
  const replyMap = {};
  comments.forEach((comment) => {
    if (comment.parentComment) {
      const parentId = comment.parentComment.toString();
      if (!replyMap[parentId]) {
        replyMap[parentId] = [];
      }
      replyMap[parentId].push(comment);
    }
  });

  return (
    <section className="my-16 mx-0 p-10 bg-[#ffffff] rounded-2xl chaptersShadow [direction:rtl] max-md:p-6">
      <div className="flex items-center gap-2.5 pt-4 pb-8">
        <h2 className="text-[27.2px] font-bold text-[#1e293b] inline-block">
          نظرات کاربران ({0})
        </h2>

        <button
          onClick={openModal}
          className="bg-[#e2852e] text-white py-0.5 px-3.75 rounded-[50px] font-semibold cursor-pointer text-[16px] transition-all duration-300"
        >
          + نوشتن نظر
        </button>
      </div>

      {parentComment.length === 0 ? (
        <p className="text-center p-12 text-[#64748b] text-[19.2px]">
          هنوز نظری برای این دوره ثبت نشده است.
        </p>
      ) : (
        <div className="flex flex-col gap-2.5">
          {parentComment.map((comment) => (
            <div
              key={comment._id}
              className="bg-[#f8fafc] p-7.5 rounded-xl border border-[#e2e8f0]"
            >
              {/* کامنت اصلی */}
              <div className="flex justify-between items-center mb-4 flex-wrap gap-4 max-md:flex-col max-md:items-start">
                <div className="flex items-center gap-4 max-md:mb-[12.8px]">
                  <div className="w-12.75 h-12.75 rounded-[50%] overflow-hidden border-3 border-[#e2e8f0]">
                    {comment.user?.avatar ? (
                      <Image
                        src={comment.user.avatar}
                        alt={comment.user.name || "کاربر"}
                        width={50}
                        height={50}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#3b82f6] text-white flex items-center justify-center font-bold text-[22.4px]">
                        {comment.user?.name?.[0] || "ک"}
                      </div>
                    )}
                  </div>
                  <span className="text-[#1e293b] font-semibold text-[17.6px]">
                    {comment.user?.name || "کاربر ناشناس"}
                  </span>
                </div>
                <span className="text-[#64748b] text-[15.2px]">
                  {formatDate(comment.createdAt)}
                </span>
              </div>

              <p className="text-[#334155] leading-7.25 text-[16px] m-0">
                {comment.text}
              </p>

              {/* پاسخ ادمین — داخل همان باکس */}
              {replyMap[comment._id] && replyMap[comment._id].length > 0 && (
                <div className="bg-[#e2852e14] border border-[#e2852ea3] rounded-xl mt-6 p-4.75">
                  <div className="flex justify-between items-center mb-4">
                    <span className="bg-[#ea8933] text-white py-1.75 px-4 rounded-[50px] font-bold text-[14.4px]">
                      پاسخ ادمین
                    </span>
                    <span className="text-[#64748b] text-[15.2px]">
                      {formatDate(replyMap[comment._id][0].createdAt)}
                    </span>
                  </div>
                  <p className="m-0 text-[#581c87] leading-7 text-[16.8px]">
                    {replyMap[comment._id][0].text}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* پیام برای کاربران لاگین‌نشده */}
      {!user && (
        <div className="mt-12 p-8 bg-[#fffbeb] border-2 border-dashed border-[#f59e0b] rounded-xl text-center text-[#92400e] text-[17.6px]">
          <p>
            برای نوشتن نظر، باید{" "}
            <Link
              href="/auth"
              className="text-[#3b82f6] font-bold underline underline-offset-6"
            >
              وارد حساب کاربری
            </Link>{" "}
            شوید.
          </p>
        </div>
      )}

      {/* مودال نوشتن کامنت */}
      {isModalOpen && (
        <div
          className="fixed top-0 right-0 left-0 bottom-0 bg-[rgba(0,0,0,0.6)] flex items-center justify-center z-1000 animate-modalCourseCommentFadeIn"
          onClick={closeModal}
        >
          <div
            className="bg-white w-[90%] max-w-150 rounded-2xl modalShadow overflow-hidden animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="py-6 px-8 bg-[#f8fafc] border-b border-[#e2e8f0] flex justify-between items-center">
              <h3 className="m-0 text-[24px] text-[#1e293b]">
                نوشتن نظر برای: {course.title}
              </h3>
              <button
                onClick={closeModal}
                className="bg-none border-0 text-[35.2px] text-[#64748b] cursor-pointer w-10 h-10 flex items-center justify-center hover:text-[#ef4444]"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmitComment} className="p-8">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="نظر شما درباره این دوره چیست؟ حداقل ۱۰ کاراکتر"
                rows="6"
                className="w-full p-5 border-2 border-[#e2e8f0] rounded-xl text-[17.6px] resize-y min-h-45 font-[inherit] focus:outline-none focus:border-[#3b82f6]"
                required
                minLength="10"
              />

              <div className="flex justify-end gap-4 mt-6">
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-32.75 bg-[#e2e8f0] text-[#334155] py-[14.5px] px-8 rounded-[50px] cursor-pointer font-semibold transition-all duration-300 hover:bg-[#cbd5e1]"
                >
                  لغو
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-33 bg-[#e2e8f0] text-[#334155] py-[14.5px] px-8.5 rounded-[50px] cursor-pointer font-semibold transition-all duration-300 hover:bg-[#3b82f6] hover:text-white disabled:opacity-70 disabled:cursor-not-allowed enabled:hover:bg-[#2563eb] enabled:hover:-translate-y-0.5"
                >
                  {loading ? "در حال ارسال..." : "ارسال نظر"}
                </button>
              </div>
            </form>

            {message.text && (
              <p
                className={`mt-4 p-4 rounded-lg text-center font-semibold ${message.type == "success" ? "bg-[#d1fae5] text-[#065f46]" : "bg-[#fee2e2] text-[#991b1b]"} `}
              >
                {message.text}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default CourseComments;
