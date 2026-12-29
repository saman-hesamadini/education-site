"use client";

import { useState } from "react";
import { FiFolder, FiPlus, FiTrash2, FiBookOpen, FiX } from "react-icons/fi";

const initialCategories = [
  { id: 1, title: "فرانت‌اند", slug: "frontend", courses: 12, active: true },
  { id: 2, title: "بک‌اند", slug: "backend", courses: 8, active: true },
  {
    id: 3,
    title: "جاوااسکریپت",
    slug: "javascript",
    courses: 15,
    active: true,
  },
  { id: 4, title: "طراحی سایت", slug: "web-design", courses: 6, active: true },
  { id: 5, title: "پایگاه داده", slug: "database", courses: 4, active: false },
];

const Categories = () => {
  const [categories, setCategories] = useState(initialCategories);
  const [newCategory, setNewCategory] = useState("");
  const [showForm, setShowForm] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();

    if (!newCategory.trim()) return;

    setCategories((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: newCategory.trim(),
        slug: `category-${Date.now()}`,
        courses: 0,
        active: true,
      },
    ]);

    setNewCategory("");
    setShowForm(false);
  };

  const handleDelete = (id) => {
    setCategories((prev) => prev.filter((category) => category.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-7" dir="rtl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800">
            مدیریت دسته‌بندی‌ها
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            دسته‌بندی‌های دوره‌های آموزشی را مدیریت کنید.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm px-5 py-3 rounded-xl transition-colors"
        >
          <FiPlus size={18} />
          افزودن دسته‌بندی
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="bg-white border border-gray-100 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-800">دسته‌بندی جدید</h2>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-gray-400 hover:text-red-500"
            >
              <FiX size={20} />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              required
              autoFocus
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="نام دسته‌بندی جدید..."
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-400"
            />

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm transition-colors"
            >
              ثبت دسته‌بندی
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <FiFolder size={23} />
              </div>

              <span
                className={`text-xs px-3 py-1.5 rounded-full ${
                  category.active
                    ? "bg-green-50 text-green-600"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {category.active ? "فعال" : "غیرفعال"}
              </span>
            </div>

            <h2 className="font-bold text-gray-800 mt-5 mb-2">
              {category.title}
            </h2>

            <p className="text-xs text-gray-400 mb-5" dir="ltr">
              {category.slug}
            </p>

            <div className="flex items-center justify-between border-t border-gray-100 pt-5">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <FiBookOpen className="text-blue-500" />
                {category.courses} دوره
              </div>

              <button
                type="button"
                onClick={() => handleDelete(category.id)}
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
                title="حذف دسته‌بندی"
              >
                <FiTrash2 size={17} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {categories.length === 0 && (
        <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center">
          <FiFolder size={40} className="mx-auto text-gray-300 mb-4" />
          <p className="text-sm text-gray-500">
            هنوز دسته‌بندی‌ای ثبت نشده است.
          </p>
        </div>
      )}
    </div>
  );
};

export default Categories;
