// "use client";

// import axios from "axios";
// import { useRouter } from "next/navigation";
// import toast from "react-hot-toast";

// const DashboardPage = () => {
//   const router = useRouter();
//   const logoutHandler = async () => {
//     try {
//       const response = await axios.post("/api/auth/logout");

//       if (response.status) {
//         toast.success("با موفقیت از حساب کاربری خود خارج شدید");
//         router.push("/auth");
//       }
//     } catch (err) {
//       toast.error("خروج از حساب با خطا مواجه شده");
//     }
//   };
//   return (
//     <>
//       <h1>صفحه داشبورد ادمین</h1>
//       <button
//         className="border-2 border-red-700 bg-red-200 rounded-2xl p-3 cursor-pointer "
//         onClick={logoutHandler}
//       >
//         خروج از حساب کاربری
//       </button>
//     </>
//   );
// };

// export default DashboardPage;

"use client";

import {
  FiUsers,
  FiBookOpen,
  FiShoppingCart,
  FiDollarSign,
  FiMessageSquare,
  FiTrendingUp,
  FiTrendingDown,
  FiCalendar,
  FiArrowLeft,
} from "react-icons/fi";

import Link from "next/link";

const stats = [
  {
    title: "تعداد کاربران",
    value: "۲,۴۸۰",
    change: "۱۲.۵٪",
    positive: true,
    icon: FiUsers,
    color: "blue",
  },
  {
    title: "دوره‌های آموزشی",
    value: "۴۸",
    change: "۸.۲٪",
    positive: true,
    icon: FiBookOpen,
    color: "purple",
  },
  {
    title: "تعداد سفارش‌ها",
    value: "۱,۳۶۵",
    change: "۶.۴٪",
    positive: true,
    icon: FiShoppingCart,
    color: "orange",
  },
  {
    title: "درآمد کل",
    value: "۸۶,۵۰۰,۰۰۰",
    unit: "تومان",
    change: "۳.۸٪",
    positive: true,
    icon: FiDollarSign,
    color: "green",
  },
];

const salesData = [
  { month: "فروردین", value: 35 },
  { month: "اردیبهشت", value: 55 },
  { month: "خرداد", value: 42 },
  { month: "تیر", value: 75 },
  { month: "مرداد", value: 60 },
  { month: "شهریور", value: 90 },
  { month: "مهر", value: 68 },
  { month: "آبان", value: 82 },
  { month: "آذر", value: 58 },
  { month: "دی", value: 95 },
  { month: "بهمن", value: 73 },
  { month: "اسفند", value: 100 },
];

const recentOrders = [
  {
    id: "ORD-1024",
    name: "علی محمدی",
    course: "آموزش جامع React",
    date: "۱۴۰۵/۰۷/۲۲",
    price: "۱,۵۰۰,۰۰۰",
    status: "paid",
  },
  {
    id: "ORD-1023",
    name: "سارا احمدی",
    course: "آموزش Next.js",
    date: "۱۴۰۵/۰۷/۲۱",
    price: "۲,۲۰۰,۰۰۰",
    status: "pending",
  },
  {
    id: "ORD-1022",
    name: "محمد رضایی",
    course: "آموزش JavaScript",
    date: "۱۴۰۵/۰۷/۲۰",
    price: "۱,۲۰۰,۰۰۰",
    status: "paid",
  },
  {
    id: "ORD-1021",
    name: "نیما کریمی",
    course: "آموزش Tailwind CSS",
    date: "۱۴۰۵/۰۷/۱۹",
    price: "۹۰۰,۰۰۰",
    status: "failed",
  },
];

const statusMap = {
  paid: {
    title: "پرداخت شده",
    style: "bg-green-100 text-green-700",
  },
  pending: {
    title: "در انتظار پرداخت",
    style: "bg-amber-100 text-amber-700",
  },
  failed: {
    title: "ناموفق",
    style: "bg-red-100 text-red-700",
  },
};

const DashboardPage = () => {
  return (
    <div dir="rtl" className="w-full space-y-6">
      {/* عنوان داشبورد */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
            داشبورد مدیریت
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            گزارش کلی عملکرد سایت آموزشی
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500 bg-white border border-gray-100 rounded-xl px-4 py-3">
          <FiCalendar size={18} />
          <span>گزارش سالانه</span>
        </div>
      </div>

      {/* کارت‌های آماری */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item) => {
          const Icon = item.icon;

          const iconColors = {
            blue: "bg-blue-50 text-blue-600",
            purple: "bg-purple-50 text-purple-600",
            orange: "bg-orange-50 text-orange-600",
            green: "bg-green-50 text-green-600",
          };

          return (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconColors[item.color]}`}
                >
                  <Icon size={23} />
                </div>

                <span
                  className={`text-xs font-semibold flex items-center gap-1 ${
                    item.positive ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {item.positive ? <FiTrendingUp /> : <FiTrendingDown />}
                  {item.change}
                </span>
              </div>

              <p className="text-sm text-gray-400 mt-5">{item.title}</p>

              <div className="flex items-baseline gap-2 mt-2">
                <h2 className="text-2xl font-bold text-gray-800">
                  {item.value}
                </h2>

                {item.unit && (
                  <span className="text-xs text-gray-400">{item.unit}</span>
                )}
              </div>

              <p className="text-xs text-gray-400 mt-3">نسبت به ماه گذشته</p>
            </div>
          );
        })}
      </section>

      {/* نمودار فروش و وضعیت سفارش‌ها */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* نمودار فروش */}
        <div className="xl:col-span-2 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-lg text-gray-800">
                روند فروش دوره‌ها
              </h2>
              <p className="text-xs text-gray-400 mt-2">
                میزان فروش در ماه‌های سال
              </p>
            </div>

            <span className="text-xs text-blue-600 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              فروش
            </span>
          </div>

          <div className="overflow-x-auto">
            <svg
              viewBox="0 0 720 270"
              className="w-full min-w-125"
              role="img"
              aria-label="نمودار نمونه روند فروش دوره‌ها"
            >
              {[40, 90, 140, 190, 240].map((y) => (
                <line
                  key={y}
                  x1="35"
                  y1={y}
                  x2="700"
                  y2={y}
                  stroke="#edf0f5"
                  strokeDasharray="4 5"
                />
              ))}

              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>

              <path
                d={`M ${salesData
                  .map(
                    (item, index) =>
                      `${55 + index * 55},${240 - item.value * 1.8}`,
                  )
                  .join(" L ")} L 660,240 L 55,240 Z`}
                fill="url(#salesGradient)"
              />

              <path
                d={`M ${salesData
                  .map(
                    (item, index) =>
                      `${55 + index * 55},${240 - item.value * 1.8}`,
                  )
                  .join(" L ")}`}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {salesData.map((item, index) => (
                <circle
                  key={item.month}
                  cx={55 + index * 55}
                  cy={240 - item.value * 1.8}
                  r="4"
                  fill="white"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                />
              ))}

              {salesData.map((item, index) => (
                <text
                  key={item.month}
                  x={55 + index * 55}
                  y="262"
                  fontSize="10"
                  textAnchor="middle"
                  fill="#9ca3af"
                >
                  {item.month}
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* وضعیت سفارش‌ها */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h2 className="font-bold text-lg text-gray-800">وضعیت سفارش‌ها</h2>
          <p className="text-xs text-gray-400 mt-2">وضعیت پرداخت سفارش‌ها</p>

          <div className="flex justify-center my-7">
            <div
              className="w-44 h-44 rounded-full flex items-center justify-center"
              style={{
                background:
                  "conic-gradient(#22c55e 0% 65%, #f59e0b 65% 85%, #ef4444 85% 100%)",
              }}
              role="img"
              aria-label="نمودار نمونه وضعیت سفارش‌ها"
            >
              <div className="w-32 h-32 rounded-full bg-white flex flex-col items-center justify-center">
                <span className="text-3xl font-bold">۱,۳۶۵</span>
                <span className="text-xs text-gray-400 mt-1">کل سفارش‌ها</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { title: "پرداخت شده", percent: "۶۵٪", color: "bg-green-500" },
              {
                title: "در انتظار پرداخت",
                percent: "۲۰٪",
                color: "bg-amber-500",
              },
              { title: "ناموفق", percent: "۱۵٪", color: "bg-red-500" },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${item.color}`} />
                  <span className="text-gray-500">{item.title}</span>
                </div>
                <span className="font-semibold">{item.percent}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* آمار کاربران و کامنت‌ها */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-lg">وضعیت کاربران</h2>
              <p className="text-xs text-gray-400 mt-2">
                خلاصه فعالیت کاربران سایت
              </p>
            </div>
            <FiUsers size={24} className="text-blue-500" />
          </div>

          <div className="grid grid-cols-2 gap-3 mt-6">
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-xs text-gray-500">کاربران جدید</p>
              <h3 className="text-2xl font-bold mt-2">۲۸۶</h3>
            </div>

            <div className="bg-purple-50 rounded-xl p-4">
              <p className="text-xs text-gray-500">کاربران فعال</p>
              <h3 className="text-2xl font-bold mt-2">۱,۸۹۰</h3>
            </div>
          </div>

          <Link
            href="/admin/users"
            className="flex items-center justify-center gap-2 mt-5 text-sm text-blue-600 hover:text-blue-800"
          >
            مدیریت کاربران
            <FiArrowLeft />
          </Link>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-lg">وضعیت کامنت‌ها</h2>
              <p className="text-xs text-gray-400 mt-2">خلاصه نظرات کاربران</p>
            </div>
            <FiMessageSquare size={24} className="text-orange-500" />
          </div>

          <div className="grid grid-cols-2 gap-3 mt-6">
            <div className="bg-orange-50 rounded-xl p-4">
              <p className="text-xs text-gray-500">کل کامنت‌ها</p>
              <h3 className="text-2xl font-bold mt-2">۵۸۰</h3>
            </div>

            <div className="bg-amber-50 rounded-xl p-4">
              <p className="text-xs text-gray-500">در انتظار بررسی</p>
              <h3 className="text-2xl font-bold mt-2">۲۴</h3>
            </div>
          </div>

          <Link
            href="/admin/comments"
            className="flex items-center justify-center gap-2 mt-5 text-sm text-blue-600 hover:text-blue-800"
          >
            مدیریت کامنت‌ها
            <FiArrowLeft />
          </Link>
        </div>
      </section>

      {/* آخرین سفارش‌ها */}
      <section className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-bold text-lg">آخرین سفارش‌ها</h2>
            <p className="text-xs text-gray-400 mt-2">
              جدیدترین سفارش‌های ثبت شده
            </p>
          </div>

          <Link
            href="/admin/orders"
            className="text-sm text-blue-600 flex items-center gap-1 hover:text-blue-800"
          >
            مشاهده همه
            <FiArrowLeft />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-162.5 text-right">
            <thead>
              <tr className="text-xs text-gray-400 border-b border-gray-100">
                <th className="py-4 px-3 font-medium">شناسه سفارش</th>
                <th className="py-4 px-3 font-medium">کاربر</th>
                <th className="py-4 px-3 font-medium">دوره</th>
                <th className="py-4 px-3 font-medium">تاریخ</th>
                <th className="py-4 px-3 font-medium">مبلغ</th>
                <th className="py-4 px-3 font-medium">وضعیت</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-4 px-3 text-xs text-blue-600 font-semibold">
                    {order.id}
                  </td>

                  <td className="py-4 px-3 text-sm font-semibold">
                    {order.name}
                  </td>

                  <td className="py-4 px-3 text-sm text-gray-500">
                    {order.course}
                  </td>

                  <td className="py-4 px-3 text-xs text-gray-400">
                    {order.date}
                  </td>

                  <td className="py-4 px-3 text-sm font-semibold">
                    {order.price}
                    <span className="text-xs text-gray-400 mr-1">تومان</span>
                  </td>

                  <td className="py-4 px-3">
                    <span
                      className={`inline-block rounded-lg px-3 py-1.5 text-xs font-medium ${
                        statusMap[order.status]?.style ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {statusMap[order.status]?.title || "نامشخص"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
