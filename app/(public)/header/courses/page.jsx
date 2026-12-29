"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import CourseCard from "@/components/ui/CourseCard";
import {
  FaBookOpen,
  FaGraduationCap,
  FaMagnifyingGlass,
  FaRotateRight,
} from "react-icons/fa6";

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("همه دوره‌ها");

  useEffect(() => {
    const getCourses = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await axios.get("/api/courses/latest?limit=100");
        setCourses(data.courses || []);
      } catch (err) {
        console.error("Error fetching courses:", err);
        setError("دریافت دوره‌ها با مشکل مواجه شد. لطفاً دوباره تلاش کنید.");
      } finally {
        setLoading(false);
      }
    };

    getCourses();
  }, []);

  const levels = useMemo(() => {
    const availableLevels = [
      ...new Set(courses.map((course) => course.level).filter(Boolean)),
    ];

    const levelTranslations = {
      advanced: "پیشرفته",
      intermediate: "متوسط",
      beginner: "مبتدی",
    };

    return [
      "همه دوره‌ها",
      ...availableLevels.map((level) => levelTranslations[level] || level),
    ];
  }, [courses]);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch = course.title
        ?.toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesLevel =
        selectedLevel === "همه دوره‌ها" || course.level === selectedLevel;

      return matchesSearch && matchesLevel;
    });
  }, [courses, search, selectedLevel]);

  return (
    <main dir="rtl" className="min-h-screen bg-[#f8fafc] pb-20">
      <section className="container mx-auto px-4 sm:px-6 md:px-7.5">
        <div className="relative overflow-hidden rounded-3xl bg-[#172b3a] px-6 py-12 text-white sm:px-10 md:py-16">
          <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full bg-[#ff7300]/20 blur-3xl" />
          <div className="absolute -bottom-24 right-1/3 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-orange-300">
              <FaGraduationCap />
              مسیر یادگیری و پیشرفت
            </span>

            <h1 className="mb-5 text-3xl font-bold leading-relaxed sm:text-4xl md:text-5xl">
              دوره‌های آموزشی
              <span className="text-[#ff963d]"> برنامه‌نویسی</span>
            </h1>

            <p className="max-w-xl text-sm leading-8 text-gray-300 sm:text-base">
              مهارت‌های برنامه‌نویسی رو قدم‌به‌قدم یاد بگیر و با آموزش‌های
              پروژه‌محور، دانش خودت رو به تجربه عملی تبدیل کن.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-gray-300">
              <span className="flex items-center gap-2">
                <FaBookOpen className="text-orange-400" />
                آموزش‌های کاربردی
              </span>
              <span className="flex items-center gap-2">
                <FaGraduationCap className="text-orange-400" />
                مناسب سطوح مختلف
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="relative inline-block text-2xl font-bold text-[#172b3a]">
              همه دوره‌ها
              <span className="absolute -bottom-1 right-0 z-0 h-2 w-full rounded bg-[#ff73004f]" />
            </h2>
            <p className="mt-3 text-sm text-gray-500">
              دوره مورد نظرت رو پیدا کن و یادگیری رو شروع کن.
            </p>
          </div>

          <div className="text-sm text-gray-500">
            {loading
              ? "در حال دریافت دوره‌ها..."
              : `${filteredCourses.length} دوره`}
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row">
          <div className="relative flex-1">
            <FaMagnifyingGlass className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جست‌وجوی نام دوره..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pr-11 pl-4 text-sm outline-none transition focus:border-orange-400 focus:bg-white"
            />
          </div>

          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-orange-400"
          >
            {levels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-4 text-gray-500">
            <FaRotateRight className="animate-spin text-3xl text-[#ff7300]" />
            <p className="text-sm">در حال بارگذاری دوره‌ها...</p>
          </div>
        ) : error ? (
          <div className="mt-10 rounded-2xl border border-red-100 bg-red-50 px-5 py-10 text-center">
            <p className="text-sm text-red-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 rounded-lg bg-red-500 px-5 py-2.5 text-sm text-white transition hover:bg-red-600"
            >
              تلاش مجدد
            </button>
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-10 sm:justify-start">
            {filteredCourses.map((course) => (
              <CourseCard key={course._id} {...course} />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 text-center">
            <FaBookOpen className="mb-4 text-4xl text-gray-300" />
            <h3 className="text-lg font-semibold text-gray-700">
              دوره‌ای پیدا نشد
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              {search || selectedLevel !== "همه دوره‌ها"
                ? "عبارت جست‌وجو یا فیلتر انتخاب‌شده رو تغییر بده."
                : "در حال حاضر دوره‌ای برای نمایش وجود نداره."}
            </p>
            {(search || selectedLevel !== "همه دوره‌ها") && (
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedLevel("همه دوره‌ها");
                }}
                className="mt-5 text-sm font-medium text-[#f97316] hover:text-orange-700"
              >
                پاک کردن فیلترها
              </button>
            )}
          </div>
        )}
      </section>
    </main>
  );
};

export default CoursesPage;
