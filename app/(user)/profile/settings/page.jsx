"use client";

import { useState } from "react";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiSave,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

const UserSettings = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "سامان",
    lastName: "حسام الدینی",
    email: "saman.webdev71@gmail.com",
    phone: "09177251428",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password && formData.password !== formData.confirmPassword) {
      alert("رمز عبور و تکرار آن یکسان نیستند.");
      return;
    }

    // در مرحله بعد اطلاعات را به API ارسال می‌کنیم.
    console.log(formData);
  };

  const inputClass =
    "w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-blue-400 focus:bg-white transition-colors";

  const labelClass = "block text-sm font-medium text-gray-600 mb-3";

  return (
    <div className="max-w-6xl mx-auto space-y-7" dir="rtl">
      <div>
        <h1 className="text-xl font-bold text-gray-800">تنظیمات حساب کاربری</h1>
        <p className="text-sm text-gray-400 mt-2">
          اطلاعات شخصی و امنیت حساب خود را مدیریت کنید.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <section className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <FiUser size={21} />
            </div>

            <div>
              <h2 className="font-bold text-gray-800">اطلاعات شخصی</h2>
              <p className="text-xs text-gray-400 mt-1">
                مشخصات فردی خود را ویرایش کنید.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>نام</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className={inputClass}
                placeholder="نام خود را وارد کنید"
              />
            </div>

            <div>
              <label className={labelClass}>نام خانوادگی</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className={inputClass}
                placeholder="نام خانوادگی خود را وارد کنید"
              />
            </div>

            <div>
              <label className={labelClass}>ایمیل</label>
              <div className="relative">
                <FiMail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`${inputClass} pr-11`}
                  placeholder="ایمیل خود را وارد کنید"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>شماره تماس</label>
              <div className="relative">
                <FiPhone className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`${inputClass} pr-11`}
                  placeholder="شماره تماس خود را وارد کنید"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Password */}
        <section className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <FiLock size={21} />
            </div>

            <div>
              <h2 className="font-bold text-gray-800">تغییر رمز عبور</h2>
              <p className="text-xs text-gray-400 mt-1">
                برای امنیت بیشتر حساب خود رمز عبور مناسبی انتخاب کنید.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>رمز عبور جدید</label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`${inputClass} pl-12`}
                  placeholder="رمز عبور جدید"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <div>
              <label className={labelClass}>تکرار رمز عبور</label>

              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={inputClass}
                placeholder="تکرار رمز عبور جدید"
              />
            </div>
          </div>
        </section>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium cursor-pointer px-7 py-3.5 rounded-xl transition-colors"
          >
            <FiSave size={18} />
            ذخیره تغییرات
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserSettings;
