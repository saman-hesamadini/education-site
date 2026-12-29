import Link from "next/link";
import {
  FaMicrophoneLines,
  FaHeadphones,
  FaPlay,
  FaArrowLeft,
  FaRegClock,
} from "react-icons/fa6";

const PodcastsPage = () => {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f8fafc] pb-20">
      <section className="container mx-auto px-4 sm:px-6 md:px-7.5">
        <div className="relative overflow-hidden rounded-3xl bg-[#172b3a] px-6 py-14 text-white sm:px-10 md:py-20">
          <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-purple-500/15 blur-3xl" />

          <div className="relative z-10 grid items-center gap-12 md:grid-cols-2">
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-orange-300">
                <FaMicrophoneLines />
                دنیای پادکست‌ها
              </span>

              <h1 className="text-3xl font-bold leading-relaxed sm:text-4xl md:text-5xl">
                یادگیری فقط
                <span className="text-[#ff963d]"> دیدن و خواندن</span> نیست!
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-8 text-gray-300 sm:text-base">
                قراره درباره برنامه‌نویسی، تجربه‌های کاری، مسیر یادگیری و دنیای
                تکنولوژی بیشتر بشنویم. محتوایی برای وقت‌هایی که می‌خوای یاد
                بگیری، حتی وقتی مشغول کارهای دیگه‌ای هستی.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#coming-soon"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#ff7300] px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  به‌زودی در دسترس
                  <FaArrowLeft />
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-white/10 bg-white/5 sm:h-80 sm:w-80">
                <div className="absolute h-52 w-52 rounded-full border border-orange-400/20 sm:h-64 sm:w-64" />
                <div className="absolute h-40 w-40 rounded-full border border-orange-400/30 sm:h-48 sm:w-48" />
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-linear-to-br from-orange-400 to-orange-700 shadow-2xl shadow-orange-950/40 sm:h-36 sm:w-36">
                  <FaHeadphones className="text-5xl text-white sm:text-6xl" />
                </div>
                <span className="absolute right-5 top-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-orange-300">
                  <FaMicrophoneLines />
                </span>
                <span className="absolute bottom-10 left-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-orange-300">
                  <FaPlay className="text-xs" />
                </span>
              </div>
            </div>
          </div>
        </div>

        <section
          id="coming-soon"
          className="mx-auto mt-16 max-w-3xl text-center"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-3xl text-[#ff7300]">
            <FaMicrophoneLines />
          </div>

          <span className="mt-6 inline-block rounded-full bg-orange-100 px-4 py-2 text-xs font-semibold text-orange-700">
            به‌زودی
          </span>

          <h2 className="mt-5 text-2xl font-bold text-[#172b3a] sm:text-3xl">
            اولین قسمت‌ها در راه‌اند
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-gray-500 sm:text-base">
            در حال آماده‌سازی مجموعه‌ای از پادکست‌های شنیدنی درباره برنامه‌نویسی
            و تکنولوژی هستیم. به‌زودی می‌تونی قسمت‌های مختلف رو همین‌جا دنبال
            کنی.
          </p>
        </section>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <FaMicrophoneLines className="text-2xl text-[#ff7300]" />
            <h3 className="mt-4 font-bold text-[#172b3a]">تجربه‌های واقعی</h3>
            <p className="mt-2 text-sm leading-7 text-gray-500">
              صحبت درباره مسیر یادگیری و تجربه‌های دنیای برنامه‌نویسی.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <FaHeadphones className="text-2xl text-[#ff7300]" />
            <h3 className="mt-4 font-bold text-[#172b3a]">
              یادگیری در هر زمان
            </h3>
            <p className="mt-2 text-sm leading-7 text-gray-500">
              محتوای صوتی برای همراهی با لحظه‌های روزمره.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <FaRegClock className="text-2xl text-[#ff7300]" />
            <h3 className="mt-4 font-bold text-[#172b3a]">قسمت‌های کاربردی</h3>
            <p className="mt-2 text-sm leading-7 text-gray-500">
              موضوعات متنوع و نکته‌هایی برای رشد در مسیر حرفه‌ای.
            </p>
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-orange-100 bg-orange-50/70 px-6 py-8 text-center">
          <h3 className="text-lg font-bold text-[#172b3a]">
            تا انتشار پادکست‌ها، یادگیری رو متوقف نکن!
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            می‌تونی از دوره‌های آموزشی سایت استفاده کنی.
          </p>
          <Link
            href="/courses"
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

export default PodcastsPage;
