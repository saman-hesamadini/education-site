import Link from "next/link";
import { FaGraduationCap } from "react-icons/fa6";
import { FiArrowLeft } from "react-icons/fi";

const Footer = () => {
  const quickLinks = [
    { title: "صفحه اصلی", href: "/" },
    { title: "دوره‌های آموزشی", href: "/header/courses" },
    { title: "پادکست‌ها", href: "/header/podcasts" },
    { title: "مقالات", href: "/header/articles" },
  ];

  const userLinks = [
    { title: "حساب کاربری", href: "/profile" },
    { title: "دوره‌های من", href: "/profile/courses" },
  ];

  return (
    <footer
      dir="rtl"
      className="mt-16 border-t border-[#ebd5ab]/60 bg-[#faf9f6] text-[#222831]"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* معرفی سام‌لرن */}
          <div className="lg:col-span-2">
            <Link href="/" className="mb-5 inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ebd5ab] text-[#393e46]">
                <FaGraduationCap size={23} />
              </div>

              <span className="text-2xl font-bold text-[#222831]">سام‌لرن</span>
            </Link>

            <h2 className="mb-4 max-w-md text-xl font-bold leading-9 sm:text-2xl">
              یادگیری، شروع یک مسیر تازه است.
            </h2>

            <p className="max-w-md text-sm leading-8 text-gray-500">
              سام‌لرن بستری برای یادگیری مهارت‌های جدید و رشد فردی و حرفه‌ای
              است. با آموزش‌های کاربردی، مسیر پیشرفت خودت را بساز.
            </p>
          </div>

          {/* لینک‌های سریع */}
          <div>
            <h3 className="mb-5 text-base font-bold">
              دسترسی سریع
              <span className="mt-2 block h-1 w-8 rounded-full bg-[#ebd5ab]" />
            </h3>

            <ul className="flex flex-col gap-4">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-gray-500 transition-colors duration-200 hover:text-[#a47d3c]"
                  >
                    <FiArrowLeft
                      size={14}
                      className="transition-transform duration-200 group-hover:-translate-x-1"
                    />
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* بخش کاربری */}
          <div>
            <h3 className="mb-5 text-base font-bold">
              بخش کاربری
              <span className="mt-2 block h-1 w-8 rounded-full bg-[#ebd5ab]" />
            </h3>

            <ul className="flex flex-col gap-4">
              {userLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-gray-500 transition-colors duration-200 hover:text-[#a47d3c]"
                  >
                    <FiArrowLeft
                      size={14}
                      className="transition-transform duration-200 group-hover:-translate-x-1"
                    />
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* پایین فوتر */}
      <div className="border-t border-gray-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-center sm:flex-row sm:px-8">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} SamLearn - تمامی حقوق محفوظ است.
          </p>

          <p className="text-xs text-[#927442]">ساخته‌شده برای یادگیری بهتر</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
