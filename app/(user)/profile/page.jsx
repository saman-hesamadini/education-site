import {
  FiUser,
  FiMail,
  FiPhone,
  FiCalendar,
  FiShield,
  FiEdit2,
  FiCheckCircle,
} from "react-icons/fi";

const UserProfile = () => {
  // اطلاعات نمونه؛ بعداً از دیتابیس دریافت می‌شوند
  const user = {
    firstName: "سامان",
    lastName: "حسام الدینی",
    email: "saman.webdev71@gmail.com",
    phone: "09177251428",
    joinedAt: "۱۴۰۴/۰۸/۱۲",
    status: "فعال",
    bio: "به دنیای برنامه‌نویسی و تکنولوژی علاقه‌مندم و همیشه در حال یادگیری و توسعه مهارت‌های جدید هستم.",
  };

  return (
    <div className="max-w-6xl mx-auto space-y-7" dir="rtl">
      {/* Profile Header */}
      <section className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="h-36 bg-linear-to-l from-blue-700 via-blue-600 to-sky-500 relative">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute w-64 h-64 rounded-full border-30 border-white -top-32 -left-10" />
            <div className="absolute w-40 h-40 rounded-full border-20 border-white top-16 left-1/3" />
          </div>
        </div>

        <div className="px-6 md:px-9 pb-7">
          <div className="flex flex-col sm:flex-row sm:items-end gap-5 -mt-12 relative">
            <div className="w-24 h-24 rounded-2xl bg-white p-1.5 shadow-md">
              <div className="w-full h-full rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                <FiUser size={42} />
              </div>
            </div>

            <div className="flex-1 sm:pb-1">
              <h1 className="text-xl font-bold text-gray-800  mt-15">
                {user.firstName} {user.lastName}
              </h1>

              <p className="text-sm text-gray-400 mt-2">
                خوش اومدی! به فضای شخصی خودت خوش اومدی.
              </p>
            </div>

            <div className="sm:pb-1">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-green-700 bg-green-50 px-4 py-2 rounded-full">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                حساب کاربری فعال
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Information */}
      <section className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8">
        <div className="flex items-center justify-between mb-7">
          <div>
            <h2 className="font-bold text-gray-800 text-lg">اطلاعات شخصی</h2>

            <p className="text-xs text-gray-400 mt-2">
              اطلاعات ثبت‌شده در حساب کاربری شما
            </p>
          </div>

          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <FiUser size={21} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
            <div className="w-11 h-11 shrink-0 rounded-xl bg-white text-blue-600 flex items-center justify-center">
              <FiUser size={20} />
            </div>

            <div>
              <p className="text-xs text-gray-400 mb-2">نام و نام خانوادگی</p>
              <p className="text-sm font-semibold text-gray-700">
                {user.firstName} {user.lastName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
            <div className="w-11 h-11 shrink-0 rounded-xl bg-white text-blue-600 flex items-center justify-center">
              <FiMail size={20} />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-gray-400 mb-2">آدرس ایمیل</p>
              <p className="text-sm font-semibold text-gray-700 break-all">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
            <div className="w-11 h-11 shrink-0 rounded-xl bg-white text-blue-600 flex items-center justify-center">
              <FiPhone size={20} />
            </div>

            <div>
              <p className="text-xs text-gray-400 mb-2">شماره تماس</p>
              <p className="text-sm font-semibold text-gray-700" dir="ltr">
                {user.phone}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
            <div className="w-11 h-11 shrink-0 rounded-xl bg-white text-blue-600 flex items-center justify-center">
              <FiCalendar size={20} />
            </div>

            <div>
              <p className="text-xs text-gray-400 mb-2">تاریخ عضویت</p>
              <p className="text-sm font-semibold text-gray-700">
                {user.joinedAt}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Account Status */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <FiShield size={22} />
            </div>

            <div>
              <h3 className="font-bold text-gray-800">وضعیت حساب</h3>
              <p className="text-xs text-gray-400 mt-1">
                وضعیت فعلی حساب کاربری
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">وضعیت عضویت</span>

            <span className="flex items-center gap-2 text-sm font-semibold text-green-600">
              <FiCheckCircle />
              {user.status}
            </span>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <FiCalendar size={22} />
            </div>

            <div>
              <h3 className="font-bold text-gray-800">عضویت در سایت</h3>
              <p className="text-xs text-gray-400 mt-1">
                از زمان شروع فعالیت شما
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-600">
            از تاریخ{" "}
            <span className="font-bold text-gray-800">{user.joinedAt}</span> عضو
            این مجموعه هستید.
          </p>
        </div>
      </section>

      {/* About Me */}
      <section className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <FiEdit2 size={21} />
          </div>

          <div>
            <h2 className="font-bold text-gray-800">درباره من</h2>

            <p className="text-xs text-gray-400 mt-1">
              توضیح کوتاهی درباره خودتان
            </p>
          </div>
        </div>

        <p className="text-sm text-gray-500 leading-8">{user.bio}</p>
      </section>
    </div>
  );
};

export default UserProfile;
