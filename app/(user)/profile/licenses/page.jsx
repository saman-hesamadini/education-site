import {
  FiAward,
  FiCalendar,
  FiDownload,
  FiExternalLink,
} from "react-icons/fi";

const licenses = [
  {
    id: 1,
    title: "گواهینامه دوره React.js",
    course: "آموزش جامع React.js",
    date: "۱۴۰۵/۰۵/۲۰",
    code: "RCT-1405-001",
  },
  {
    id: 2,
    title: "گواهینامه دوره JavaScript",
    course: "آموزش JavaScript",
    date: "۱۴۰۵/۰۳/۱۵",
    code: "JS-1405-002",
  },
];

const UserLicenses = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-7" dir="rtl">
      <div>
        <h1 className="text-xl font-bold text-gray-800">گواهینامه‌های من</h1>
        <p className="text-sm text-gray-400 mt-2">
          مدارک و گواهینامه‌های دریافت‌شده شما
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {licenses.map((license) => (
          <div
            key={license.id}
            className="bg-white border border-gray-100 rounded-2xl overflow-hidden"
          >
            <div className="bg-linear-to-l from-blue-700 to-blue-500 p-7 text-white relative overflow-hidden">
              <div className="absolute -left-8 -top-12 w-40 h-40 rounded-full border-20 border-white/10" />

              <FiAward size={40} className="mb-5 relative" />

              <h2 className="font-bold text-lg relative">{license.title}</h2>

              <p className="text-blue-100 text-xs mt-2 relative">
                صادر شده توسط مجموعه آموزشی
              </p>
            </div>

            <div className="p-6">
              <p className="text-sm font-semibold text-gray-700 mb-5">
                {license.course}
              </p>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400 flex items-center gap-2">
                    <FiCalendar />
                    تاریخ صدور
                  </span>
                  <span className="text-gray-700 font-medium">
                    {license.date}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">کد گواهینامه</span>
                  <span className="text-gray-700 font-medium" dir="ltr">
                    {license.code}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-7">
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-500 text-white text-xs font-medium hover:bg-blue-700 cursor-pointer transition-colors"
                >
                  <FiExternalLink size={16} />
                  مشاهده مدرک
                </button>

                <button
                  type="button"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-gray-50 text-gray-600 text-xs font-medium hover:bg-gray-100 transition-colors"
                >
                  <FiDownload size={16} />
                  دریافت مدرک
                </button>
              </div>
            </div>
          </div>
        ))}

        {licenses.length === 0 && (
          <div className="md:col-span-2 bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <FiAward size={40} className="mx-auto text-gray-300 mb-4" />
            <h2 className="font-bold text-gray-700 mb-2">
              هنوز گواهینامه‌ای دریافت نکرده‌اید
            </h2>
            <p className="text-sm text-gray-400">
              پس از تکمیل دوره‌های واجد شرایط، گواهینامه‌های شما اینجا قرار
              می‌گیرند.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserLicenses;
