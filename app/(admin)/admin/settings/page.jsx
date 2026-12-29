"use client";

import { useState } from "react";
import {
  FiSettings,
  FiGlobe,
  FiMail,
  FiPhone,
  FiSave,
  FiShield,
  FiBell,
} from "react-icons/fi";

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    siteName: "آکادمی برنامه‌نویسی",
    siteDescription: "آموزش تخصصی برنامه‌نویسی و طراحی وب",
    supportEmail: "support@example.com",
    phone: "02112345678",
    allowRegister: true,
    maintenanceMode: false,
    sendNotifications: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ذخیره تنظیمات در دیتابیس در مرحله بعد
    console.log(settings);
  };

  const inputClass =
    "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-blue-400 focus:bg-white transition-colors";

  const toggleClass =
    "relative w-11 h-6 rounded-full transition-colors cursor-pointer peer-checked:bg-blue-600 bg-gray-300 after:content-[''] after:absolute after:top-1 after:right-1 after:w-4 after:h-4 after:rounded-full after:bg-white after:transition-transform peer-checked:after:-translate-x-5";

  return (
    <div className="max-w-6xl mx-auto space-y-7" dir="rtl">
      <div>
        <h1 className="text-xl font-bold text-gray-800">تنظیمات سایت</h1>
        <p className="text-sm text-gray-400 mt-2">
          تنظیمات عمومی و مدیریتی وب‌سایت را کنترل کنید.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* General Settings */}
        <section className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <FiGlobe size={21} />
            </div>

            <div>
              <h2 className="font-bold text-gray-800">تنظیمات عمومی</h2>
              <p className="text-xs text-gray-400 mt-1">اطلاعات اصلی وب‌سایت</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm text-gray-600 mb-3">
                نام سایت
              </label>
              <input
                required
                name="siteName"
                value={settings.siteName}
                onChange={handleChange}
                className={inputClass}
                placeholder="نام وب‌سایت"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-3">
                توضیحات سایت
              </label>
              <textarea
                rows={4}
                name="siteDescription"
                value={settings.siteDescription}
                onChange={handleChange}
                className={`${inputClass} resize-y leading-7`}
                placeholder="توضیحات کوتاه درباره سایت"
              />
            </div>
          </div>
        </section>

        {/* Contact Settings */}
        <section className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <FiMail size={21} />
            </div>

            <div>
              <h2 className="font-bold text-gray-800">اطلاعات تماس</h2>
              <p className="text-xs text-gray-400 mt-1">
                راه‌های ارتباط کاربران با پشتیبانی
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-600 mb-3">
                ایمیل پشتیبانی
              </label>

              <div className="relative">
                <FiMail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  required
                  type="email"
                  name="supportEmail"
                  value={settings.supportEmail}
                  onChange={handleChange}
                  className={`${inputClass} pr-11`}
                  placeholder="support@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-3">
                شماره تماس
              </label>

              <div className="relative">
                <FiPhone className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  name="phone"
                  value={settings.phone}
                  onChange={handleChange}
                  className={`${inputClass} pr-11`}
                  placeholder="شماره تماس پشتیبانی"
                />
              </div>
            </div>
          </div>
        </section>

        {/* System Settings */}
        <section className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <FiShield size={21} />
            </div>

            <div>
              <h2 className="font-bold text-gray-800">تنظیمات سیستم</h2>
              <p className="text-xs text-gray-400 mt-1">
                مدیریت دسترسی و وضعیت فعالیت سایت
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <h3 className="text-sm font-semibold text-gray-700">
                  ثبت‌نام کاربران جدید
                </h3>
                <p className="text-xs text-gray-400 mt-2">
                  اجازه ایجاد حساب کاربری جدید به بازدیدکنندگان
                </p>
              </div>

              <input
                type="checkbox"
                name="allowRegister"
                checked={settings.allowRegister}
                onChange={handleChange}
                className="peer sr-only"
              />
              <span className={toggleClass} />
            </label>

            <div className="border-t border-gray-100" />

            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <h3 className="text-sm font-semibold text-gray-700">
                  حالت تعمیر و نگهداری
                </h3>
                <p className="text-xs text-gray-400 mt-2">
                  نمایش صفحه تعمیرات به بازدیدکنندگان سایت
                </p>
              </div>

              <input
                type="checkbox"
                name="maintenanceMode"
                checked={settings.maintenanceMode}
                onChange={handleChange}
                className="peer sr-only"
              />
              <span className={toggleClass} />
            </label>

            <div className="border-t border-gray-100" />

            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <FiBell className="text-gray-400" />
                  اعلان‌ها
                </h3>
                <p className="text-xs text-gray-400 mt-2">
                  فعال بودن ارسال اعلان‌های سیستمی
                </p>
              </div>

              <input
                type="checkbox"
                name="sendNotifications"
                checked={settings.sendNotifications}
                onChange={handleChange}
                className="peer sr-only"
              />
              <span className={toggleClass} />
            </label>
          </div>
        </section>

        {/* Save */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-7 py-3.5 rounded-xl transition-colors"
          >
            <FiSave size={18} />
            ذخیره تنظیمات
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;
