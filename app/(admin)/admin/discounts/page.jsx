"use client";

import { useState } from "react";
import {
  FiTag,
  FiPlus,
  FiTrash2,
  FiX,
  FiCalendar,
  FiCopy,
} from "react-icons/fi";

const initialDiscounts = [
  {
    id: 1,
    code: "WELCOME20",
    percent: 20,
    startDate: "۱۴۰۵/۰۸/۰۱",
    endDate: "۱۴۰۵/۰۹/۰۱",
    usage: 35,
    maxUsage: 100,
    active: true,
  },
  {
    id: 2,
    code: "SUMMER30",
    percent: 30,
    startDate: "۱۴۰۵/۰۵/۰۱",
    endDate: "۱۴۰۵/۰۶/۰۱",
    usage: 80,
    maxUsage: 80,
    active: false,
  },
  {
    id: 3,
    code: "NEWUSER10",
    percent: 10,
    startDate: "۱۴۰۵/۰۸/۱۰",
    endDate: "۱۴۰۵/۱۰/۱۰",
    usage: 12,
    maxUsage: 50,
    active: true,
  },
];

const Discounts = () => {
  const [discounts, setDiscounts] = useState(initialDiscounts);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    code: "",
    percent: "",
    startDate: "",
    endDate: "",
    maxUsage: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAdd = (e) => {
    e.preventDefault();

    if (
      !formData.code.trim() ||
      !formData.percent ||
      !formData.startDate ||
      !formData.endDate ||
      !formData.maxUsage
    )
      return;

    if (Number(formData.percent) < 1 || Number(formData.percent) > 100) {
      return;
    }

    if (Number(formData.maxUsage) < 1) return;

    setDiscounts((prev) => [
      ...prev,
      {
        id: Date.now(),
        code: formData.code.trim().toUpperCase(),
        percent: Number(formData.percent),
        startDate: formData.startDate,
        endDate: formData.endDate,
        usage: 0,
        maxUsage: Number(formData.maxUsage),
        active: true,
      },
    ]);

    setFormData({
      code: "",
      percent: "",
      startDate: "",
      endDate: "",
      maxUsage: "",
    });

    setShowForm(false);
  };

  const handleDelete = (id) => {
    setDiscounts((prev) => prev.filter((discount) => discount.id !== id));
  };

  const inputClass =
    "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-400 transition-colors";

  return (
    <div className="max-w-6xl mx-auto space-y-7" dir="rtl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800">مدیریت تخفیف‌ها</h1>
          <p className="text-sm text-gray-400 mt-2">
            کدهای تخفیف و پیشنهادهای ویژه سایت را مدیریت کنید.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm px-5 py-3 rounded-xl transition-colors"
        >
          <FiPlus size={18} />
          ایجاد تخفیف جدید
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
            <FiTag size={21} />
          </div>
          <p className="text-xs text-gray-400 mb-2">کل کدهای تخفیف</p>
          <h3 className="text-2xl font-bold text-gray-800">
            {discounts.length}
          </h3>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center mb-4">
            <FiCalendar size={21} />
          </div>
          <p className="text-xs text-gray-400 mb-2">کدهای فعال</p>
          <h3 className="text-2xl font-bold text-gray-800">
            {discounts.filter((item) => item.active).length}
          </h3>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
            <FiTag size={21} />
          </div>
          <p className="text-xs text-gray-400 mb-2">مجموع استفاده</p>
          <h3 className="text-2xl font-bold text-gray-800">
            {discounts.reduce((sum, item) => sum + item.usage, 0)}
          </h3>
        </div>
      </div>

      {/* Add Discount Form */}
      {showForm && (
        <form
          onSubmit={handleAdd}
          className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 space-y-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-gray-800">ایجاد کد تخفیف</h2>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-gray-400 hover:text-red-500"
            >
              <FiX size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm text-gray-600 mb-3">
                کد تخفیف
              </label>
              <input
                required
                name="code"
                value={formData.code}
                onChange={handleChange}
                className={inputClass}
                placeholder="مثلاً OFF20"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-3">
                درصد تخفیف
              </label>
              <input
                required
                type="number"
                min="1"
                max="100"
                name="percent"
                value={formData.percent}
                onChange={handleChange}
                className={inputClass}
                placeholder="مثلاً ۲۰"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-3">
                تاریخ شروع
              </label>
              <input
                required
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-3">
                تاریخ پایان
              </label>
              <input
                required
                type="date"
                min={formData.startDate || undefined}
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-3">
                حداکثر تعداد استفاده
              </label>
              <input
                required
                type="number"
                min="1"
                name="maxUsage"
                value={formData.maxUsage}
                onChange={handleChange}
                className={inputClass}
                placeholder="مثلاً ۱۰۰"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-7 py-3 rounded-xl transition-colors"
            >
              ثبت کد تخفیف
            </button>
          </div>
        </form>
      )}

      {/* Discounts List */}
      <section className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="font-bold text-gray-800">لیست کدهای تخفیف</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right min-w-187.5">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">کد تخفیف</th>
                <th className="px-5 py-4 font-medium">میزان تخفیف</th>
                <th className="px-5 py-4 font-medium">بازه اعتبار</th>
                <th className="px-5 py-4 font-medium">میزان استفاده</th>
                <th className="px-5 py-4 font-medium">وضعیت</th>
                <th className="px-5 py-4 font-medium">عملیات</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {discounts.map((discount) => (
                <tr key={discount.id} className="hover:bg-gray-50/70">
                  <td className="px-5 py-5">
                    <div className="flex items-center gap-2">
                      <FiTag className="text-blue-500" />
                      <span
                        className="font-semibold text-sm text-gray-700"
                        dir="ltr"
                      >
                        {discount.code}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          navigator.clipboard.writeText(discount.code)
                        }
                        title="کپی کد"
                        className="text-gray-400 hover:text-blue-600"
                      >
                        <FiCopy size={14} />
                      </button>
                    </div>
                  </td>

                  <td className="px-5 py-5 text-sm font-semibold text-blue-600">
                    {discount.percent}%
                  </td>

                  <td className="px-5 py-5 text-xs text-gray-500">
                    <div>{discount.startDate}</div>
                    <div className="mt-2">{discount.endDate}</div>
                  </td>

                  <td className="px-5 py-5 text-sm text-gray-600">
                    {discount.usage} / {discount.maxUsage}
                  </td>

                  <td className="px-5 py-5">
                    <span
                      className={`text-xs px-3 py-1.5 rounded-full ${
                        discount.active
                          ? "bg-green-50 text-green-600"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {discount.active ? "فعال" : "غیرفعال"}
                    </span>
                  </td>

                  <td className="px-5 py-5">
                    <button
                      type="button"
                      onClick={() => handleDelete(discount.id)}
                      className="w-9 h-9 flex items-center justify-center rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
                      title="حذف تخفیف"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {discounts.length === 0 && (
          <p className="text-center text-sm text-gray-400 py-12">
            هنوز کد تخفیفی ثبت نشده است.
          </p>
        )}
      </section>
    </div>
  );
};

export default Discounts;
