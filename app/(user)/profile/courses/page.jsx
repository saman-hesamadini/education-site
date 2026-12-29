import Link from "next/link";
import { FiBookOpen, FiPlay, FiClock } from "react-icons/fi";

const courses = [
  {
    id: 1,
    title: "آموزش جامع React.js",
    teacher: "علی محمدی",
    image: "/images/courses/1791817018598-54192064.jpg",
    progress: 65,
    status: "در حال یادگیری",
  },
  {
    id: 2,
    title: "آموزش Next.js",
    teacher: "محمد رضایی",
    image: "/images/courses/1791816587815-790186815.jpg",
    progress: 100,
    status: "تکمیل شده",
  },
  {
    id: 3,
    title: "آموزش Tailwind CSS",
    teacher: "رضا احمدی",
    image: "/images/courses/1791816806210-362936498.jpg",
    progress: 25,
    status: "در حال یادگیری",
  },
];

const UserCourses = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-7" dir="rtl">
      <div>
        <h1 className="text-xl font-bold text-gray-800">دوره‌های من</h1>
        <p className="text-sm text-gray-400 mt-2">
          دوره‌های آموزشی ثبت‌نام‌شده خود را مدیریت کنید.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-44 bg-gray-100 overflow-hidden">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5">
              <span
                className={`text-xs px-3 py-1.5 rounded-full ${
                  course.progress === 100
                    ? "bg-green-50 text-green-600"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                {course.status}
              </span>

              <h2 className="font-bold text-gray-800 mt-4 mb-2">
                {course.title}
              </h2>

              <p className="text-xs text-gray-400">مدرس: {course.teacher}</p>

              <div className="mt-6">
                <div className="flex justify-between text-xs mb-3">
                  <span className="text-gray-500">پیشرفت دوره</span>
                  <span className="font-bold text-blue-600">
                    {course.progress}%
                  </span>
                </div>

                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                className="w-full mt-6 flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 cursor-pointer text-white text-sm font-medium py-3 rounded-xl transition-colors"
              >
                <FiPlay />
                {course.progress === 100 ? "مشاهده مجدد دوره" : "ادامه یادگیری"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {courses.length === 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <FiBookOpen size={40} className="mx-auto text-gray-300 mb-4" />
          <h2 className="font-bold text-gray-700 mb-2">
            هنوز در دوره‌ای ثبت‌نام نکرده‌اید
          </h2>
          <p className="text-sm text-gray-400">
            بعد از ثبت‌نام، دوره‌های شما در این قسمت نمایش داده می‌شوند.
          </p>
        </div>
      )}
    </div>
  );
};

export default UserCourses;
