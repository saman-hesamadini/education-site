import Link from "next/link";
import {
  FaNewspaper,
  FaBookOpen,
  FaCode,
  FaLightbulb,
  FaArrowLeft,
  FaPenNib,
} from "react-icons/fa6";

const ArticlesPage = () => {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f8fafc] pb-20">
      <section className="container mx-auto px-4 sm:px-6 md:px-7.5">
        <div className="relative overflow-hidden rounded-3xl bg-[#172b3a] px-6 py-14 text-white sm:px-10 md:py-20">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-orange-300">
              <FaNewspaper />
              مجله آموزشی
            </span>

            <h1 className="text-3xl font-bold leading-relaxed sm:text-4xl md:text-5xl">
              دنیای دانش و<span className="text-[#ff963d]"> برنامه‌نویسی</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-8 text-gray-300 sm:text-base">
              اینجا قراره مطالب آموزشی، نکته‌های کاربردی و تجربه‌هایی درباره
              برنامه‌نویسی و تکنولوژی بخونی و دانش خودت رو عمیق‌تر کنی.
            </p>
          </div>

          <div className="pointer-events-none absolute left-10 top-1/2 hidden -translate-y-1/2 rotate-12 opacity-10 md:block">
            <FaNewspaper className="text-[190px]" />
          </div>
        </div>

        <section className="mx-auto mt-16 max-w-3xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-3xl text-[#ff7300]">
            <FaPenNib />
          </div>

          <span className="mt-6 inline-block rounded-full bg-orange-100 px-4 py-2 text-xs font-semibold text-orange-700">
            در حال آماده‌سازی
          </span>

          <h2 className="mt-5 text-2xl font-bold text-[#172b3a] sm:text-3xl">
            مطالب مفید به‌زودی منتشر می‌شن
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-gray-500 sm:text-base">
            در حال آماده‌سازی مقالاتی هستیم که مفاهیم برنامه‌نویسی رو ساده‌تر
            توضیح بدن و در حل مسائل واقعی بهت کمک کنن. به‌زودی می‌تونی مطالب
            جدید رو از همین بخش دنبال کنی.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-center text-xl font-bold text-[#172b3a] sm:text-2xl">
            موضوعاتی که در این بخش دنبال می‌کنیم
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-xl text-[#ff7300]">
                <FaCode />
              </div>
              <h3 className="mt-5 font-bold text-[#172b3a]">
                برنامه‌نویسی و توسعه وب
              </h3>
              <p className="mt-2 text-sm leading-7 text-gray-500">
                مفاهیم و تکنیک‌های کاربردی برای توسعه وب و ساخت پروژه‌های واقعی.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-xl text-[#ff7300]">
                <FaBookOpen />
              </div>
              <h3 className="mt-5 font-bold text-[#172b3a]">آموزش و یادگیری</h3>
              <p className="mt-2 text-sm leading-7 text-gray-500">
                راهنماها و نکته‌هایی برای یادگیری بهتر و اصولی‌تر برنامه‌نویسی.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:col-span-2 lg:col-span-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-xl text-[#ff7300]">
                <FaLightbulb />
              </div>
              <h3 className="mt-5 font-bold text-[#172b3a]">
                تجربه و نکته‌های فنی
              </h3>
              <p className="mt-2 text-sm leading-7 text-gray-500">
                راه‌حل‌ها، تجربه‌ها و نکته‌هایی که در مسیر توسعه نرم‌افزار به
                کار میان.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-14 rounded-2xl border border-orange-100 bg-orange-50/70 px-6 py-8 text-center">
          <h3 className="text-lg font-bold text-[#172b3a]">
            دوست داری یادگیری رو از همین حالا شروع کنی؟
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            سری به دوره‌های آموزشی بزن.
          </p>
          <Link
            href="/header/courses"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#ff7300] px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            مشاهده دوره‌ها
            <FaArrowLeft />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ArticlesPage;
