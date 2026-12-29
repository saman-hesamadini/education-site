"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  FiBookOpen,
  FiSearch,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiUsers,
  FiDollarSign,
  FiEye,
  FiFilter,
} from "react-icons/fi";

const initialCourses = [
  {
    id: 1,
    title: "آموزش جامع React.js",
    teacher: "علی محمدی",
    category: "فرانت‌اند",
    price: 1250000,
    students: 245,
    status: "منتشر شده",
  },
  {
    id: 2,
    title: "آموزش Next.js",
    teacher: "محمد رضایی",
    category: "فرانت‌اند",
    price: 1800000,
    students: 180,
    status: "منتشر شده",
  },
  {
    id: 3,
    title: "آموزش JavaScript",
    teacher: "رضا احمدی",
    category: "جاوااسکریپت",
    price: 950000,
    students: 320,
    status: "منتشر شده",
  },
  {
    id: 4,
    title: "آموزش Node.js",
    teacher: "حسین کریمی",
    category: "بک‌اند",
    price: 1450000,
    students: 0,
    status: "پیش‌نویس",
  },
  {
    id: 5,
    title: "آموزش Tailwind CSS",
    teacher: "امیر حسینی",
    category: "فرانت‌اند",
    price: 750000,
    students: 95,
    status: "منتشر شده",
  },
  {
    id: 6,
    title: "آموزش MongoDB",
    teacher: "مهدی رضایی",
    category: "بک‌اند",
    price: 1100000,
    students: 65,
    status: "غیرفعال",
  },
];

const AdminCourses = () => {
  const [courses, setCourses] = useState(initialCourses);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("همه دسته‌بندی‌ها");
  const [status, setStatus] = useState("همه وضعیت‌ها");

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.teacher.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "همه دسته‌بندی‌ها" || course.category === category;

      const matchesStatus =
        status === "همه وضعیت‌ها" || course.status === status;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [courses, search, category, status]);

  const publishedCount = courses.filter(
    (course) => course.status === "منتشر شده",
  ).length;

  const totalStudents = courses.reduce(
    (sum, course) => sum + course.students,
    0,
  );

  const handleDelete = (id) => {
    setCourses((prev) => prev.filter((course) => course.id !== id));
  };

  const handleStatusChange = (id, newStatus) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === id ? { ...course, status: newStatus } : course,
      ),
    );
  };

  const formatPrice = (price) => new Intl.NumberFormat("fa-IR").format(price);

  return (
    <div className="max-w-7xl mx-auto space-y-7" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800">
            مدیریت دوره‌های آموزشی
          </h1>

          <p className="text-sm text-gray-400 mt-2">
            مشاهده و مدیریت تمام دوره‌های ارائه‌شده در سایت
          </p>
        </div>

        <Link
          href="/admin/courses"
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm px-5 py-3 rounded-xl transition-colors"
        >
          <FiPlus size={18} />
          افزودن دوره جدید
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
            <FiBookOpen size={22} />
          </div>

          <p className="text-xs text-gray-400 mb-2">مجموع دوره‌ها</p>

          <h2 className="text-2xl font-bold text-gray-800">
            {courses.length.toLocaleString("fa-IR")}
          </h2>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center mb-4">
            <FiEye size={22} />
          </div>

          <p className="text-xs text-gray-400 mb-2">دوره‌های منتشرشده</p>

          <h2 className="text-2xl font-bold text-gray-800">
            {publishedCount.toLocaleString("fa-IR")}
          </h2>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
            <FiUsers size={22} />
          </div>

          <p className="text-xs text-gray-400 mb-2">مجموع دانشجویان</p>

          <h2 className="text-2xl font-bold text-gray-800">
            {totalStudents.toLocaleString("fa-IR")}
          </h2>
        </div>
      </div>

      {/* Filters */}
      <section className="bg-white border border-gray-100 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-5">
          <FiFilter className="text-blue-600" />
          <h2 className="font-bold text-gray-800 text-sm">
            جستجو و فیلتر دوره‌ها
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجو بر اساس نام دوره یا مدرس..."
              className="w-full bg-gray-50 border border-gray-100 rounded-xl pr-11 pl-4 py-3 text-sm outline-none focus:border-blue-400 transition-colors"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-600 outline-none focus:border-blue-400"
          >
            <option>همه دسته‌بندی‌ها</option>
            <option>فرانت‌اند</option>
            <option>بک‌اند</option>
            <option>جاوااسکریپت</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-600 outline-none focus:border-blue-400"
          >
            <option>همه وضعیت‌ها</option>
            <option>منتشر شده</option>
            <option>پیش‌نویس</option>
            <option>غیرفعال</option>
          </select>
        </div>
      </section>

      {/* Courses Table */}
      <section className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="font-bold text-gray-800">لیست دوره‌ها</h2>

          <span className="text-xs text-gray-400">
            {filteredCourses.length.toLocaleString("fa-IR")} دوره یافت شد
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-225 text-right">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">عنوان دوره</th>
                <th className="px-5 py-4 font-medium">مدرس</th>
                <th className="px-5 py-4 font-medium">دسته‌بندی</th>
                <th className="px-5 py-4 font-medium">قیمت</th>
                <th className="px-5 py-4 font-medium">دانشجویان</th>
                <th className="px-5 py-4 font-medium">وضعیت</th>
                <th className="px-5 py-4 font-medium">عملیات</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredCourses.map((course) => (
                <tr
                  key={course.id}
                  className="hover:bg-gray-50/70 transition-colors"
                >
                  <td className="px-5 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <FiBookOpen size={19} />
                      </div>

                      <span className="text-sm font-semibold text-gray-700">
                        {course.title}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-5 text-sm text-gray-500">
                    {course.teacher}
                  </td>

                  <td className="px-5 py-5">
                    <span className="text-xs bg-gray-100 text-gray-600 px-3 py-2 rounded-lg">
                      {course.category}
                    </span>
                  </td>

                  <td className="px-5 py-5">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <FiDollarSign className="text-gray-400" size={15} />
                      {formatPrice(course.price)}
                      <span className="text-xs text-gray-400">تومان</span>
                    </div>
                  </td>

                  <td className="px-5 py-5 text-sm text-gray-600">
                    {course.students.toLocaleString("fa-IR")}
                  </td>

                  <td className="px-5 py-5">
                    <select
                      value={course.status}
                      onChange={(e) =>
                        handleStatusChange(course.id, e.target.value)
                      }
                      className={`text-xs rounded-lg px-3 py-2 outline-none cursor-pointer border-0 ${
                        course.status === "منتشر شده"
                          ? "bg-green-50 text-green-600"
                          : course.status === "پیش‌نویس"
                            ? "bg-amber-50 text-amber-600"
                            : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <option>منتشر شده</option>
                      <option>پیش‌نویس</option>
                      <option>غیرفعال</option>
                    </select>
                  </td>

                  <td className="px-5 py-5">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/courses/${course.id}`}
                        title="ویرایش دوره"
                        className="w-9 h-9 flex items-center justify-center rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                      >
                        <FiEdit2 size={16} />
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDelete(course.id)}
                        title="حذف دوره"
                        className="w-9 h-9 flex items-center justify-center rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredCourses.length === 0 && (
          <div className="py-16 text-center">
            <FiBookOpen size={40} className="mx-auto text-gray-300 mb-4" />

            <h3 className="font-bold text-gray-700 mb-2">دوره‌ای پیدا نشد</h3>

            <p className="text-sm text-gray-400">
              عبارت جستجو یا فیلترهای انتخابی را تغییر دهید.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminCourses;
