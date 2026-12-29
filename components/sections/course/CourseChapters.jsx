"use client";

import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { FaLock, FaDownload } from "react-icons/fa";

const CourseChapters = ({ course }) => {
  const [openChapter, setOpenChapter] = useState(0); // اولین فصل باز باشه

  const { user } = useAuth();

  // چک خرید
  const hasPurchased =
    user &&
    user.purchasedCourses?.some(
      (purchasedCourse) => purchasedCourse === course._id,
    );

  const toggleOpenChapter = (chapterIndex) => {
    setOpenChapter(openChapter === chapterIndex ? null : chapterIndex);
    //setOpenChapter(chapterIndex);
  };

  if (!course?.chapters || course.chapters.length === 0) {
    return (
      <section className="my-16 mx-0 p-10 bg-[#ffffff] rounded-2xl chaptersShadow [direction:rtl] max-md:p-6">
        <h2 className="text-[27.5px] font-bold text-[#1e293b] m-0">
          سرفصل‌های دوره
        </h2>
        <p className="text-center p-12 text-[#64748b] text-[19.2px]">
          سرفصل‌هایی برای این دوره تعریف نشده است.
        </p>
      </section>
    );
  }

  return (
    <section className="my-16 mx-0 p-10 bg-[#ffffff] rounded-2xl chaptersShadow [direction:rtl] max-md:p-6">
      <div className="flex justify-between items-center mb-8 gap-4 flex-wrap max-md:flex-col max-md:items-stretch">
        <h2 className="text-[27.5px] font-bold text-[#1e293b] m-0">
          سرفصل‌های دوره
        </h2>
        <div className="flex gap-6 text-[#475569] text-[17.6px]">
          <span className="flex items-center gap-2">
            {course.lessonsCount} جلسه
          </span>
        </div>
      </div>

      <div className="border border-[#e2e8f0] rounded-xl overflow-hidden">
        {course.chapters.map((chapter, chIndex) => (
          <div
            key={chIndex}
            className={`border border-[#e2e8f0] transition-colors duration-300 hover:bg-[#f8fafc] last:border-b-0 ${
              openChapter === chIndex ? "bg-[#f1f5f9]" : ""
            }`}
          >
            <div
              className="p-6 cursor-pointer flex justify-between items-center bg-[#f1f5f9] transition-[background] duration-300 hover:bg-[#e2e8f0] max-md:p-4.75"
              onClick={() => toggleOpenChapter(chIndex)}
            >
              <h3 className="m-0 text-lg font-semibold text-[#1e293b] max-md:text-[17.6px]">
                {chapter.title}
              </h3>
              <span
                className={`text-[1.2rem] transition-transform duration-300 ${
                  openChapter === chIndex ? "rotate-120" : "rotate-0"
                }`}
              >
                {openChapter === chIndex ? "▲" : "▼"}
              </span>
            </div>

            {openChapter === chIndex && (
              <div className="py-4 px-6 bg-white transition-all duration-500 animate-courseChaptersLesson">
                {chapter.lessons.map((lesson, lesIndex) => {
                  const canAccess = hasPurchased || lesson.isFree;

                  return (
                    <div
                      key={lesIndex}
                      className="flex justify-between items-center py-4 px-0 border-dashed border-[#e2e8f0] last:border-b-0"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        {canAccess ? (
                          <a
                            href={lesson.videoUrl}
                            download
                            className="flex items-center gap-4 text-[#1e293b] transition-colors duration-300 hover:text-[#3b82f6] max-md:flex-col max-md:items-start max-md:gap-3.25"
                          >
                            <FaDownload
                              className="text-[22.4px]"
                              color="#10b981"
                            />
                            <span className="text-[17.6px]">
                              {lesson.title}
                            </span>
                          </a>
                        ) : (
                          <div className="flex items-center gap-4 text-[#94a3b8]">
                            <FaLock className="text-[#ef4444] text-[19.2px]" />
                            <span className="text-[17.6px]">
                              {lesson.title}
                            </span>
                          </div>
                        )}
                      </div>

                      {canAccess && (
                        <div className="flex items-center gap-4 text-[#64748b] text-[15.2px] max-md:self-end">
                          <span>{lesson.duration}</span>
                        </div>
                      )}

                      {!canAccess && (
                        <p className="text-[14.5px] text-[#ef4444] mt-2 text-center">
                          قفل شده — برای دسترسی دوره را خریداری کنید.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default CourseChapters;
