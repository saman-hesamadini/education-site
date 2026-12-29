import { FiMessageSquare, FiCalendar, FiStar } from "react-icons/fi";

const comments = [
  {
    id: 1,
    course: "آموزش جامع React.js",
    date: "۱۴۰۵/۰۷/۱۲",
    rating: 5,
    status: "تأیید شده",
    text: "یکی از بهترین دوره‌هایی بود که برای یادگیری React مشاهده کردم. توضیحات مدرس کاملاً روان و کاربردی بود.",
  },
  {
    id: 2,
    course: "آموزش Next.js",
    date: "۱۴۰۵/۰۶/۲۵",
    rating: 4,
    status: "در انتظار تأیید",
    text: "محتوای دوره خوب و کاربردی بود. مثال‌های عملی آن به درک بهتر مفاهیم کمک زیادی کرد.",
  },
];

const UserComments = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-7" dir="rtl">
      <div>
        <h1 className="text-xl font-bold text-gray-800">نظرات من</h1>
        <p className="text-sm text-gray-400 mt-2">
          دیدگاه‌ها و نظرات ثبت‌شده شما درباره دوره‌های آموزشی
        </p>
      </div>

      <div className="space-y-5">
        {comments.map((comment) => (
          <article
            key={comment.id}
            className="bg-white border border-gray-100 rounded-2xl p-6 md:p-7"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div>
                <h2 className="font-bold text-gray-800">{comment.course}</h2>

                <div className="flex items-center gap-2 text-xs text-gray-400 mt-3">
                  <FiCalendar />
                  {comment.date}
                </div>
              </div>

              <span
                className={`w-fit text-xs px-3 py-2 rounded-full ${
                  comment.status === "تأیید شده"
                    ? "bg-green-50 text-green-600"
                    : "bg-amber-50 text-amber-600"
                }`}
              >
                {comment.status}
              </span>
            </div>

            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <FiStar
                  key={index}
                  size={17}
                  className={
                    index < comment.rating
                      ? "fill-amber-400 text-amber-400"
                      : "text-gray-200"
                  }
                />
              ))}
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <FiMessageSquare className="text-blue-500 mt-1 shrink-0" />
                <p className="text-sm text-gray-600 leading-8">
                  {comment.text}
                </p>
              </div>
            </div>
          </article>
        ))}

        {comments.length === 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <FiMessageSquare size={40} className="mx-auto text-gray-300 mb-4" />
            <h2 className="font-bold text-gray-700 mb-2">
              هنوز نظری ثبت نکرده‌اید
            </h2>
            <p className="text-sm text-gray-400">
              نظرات شما درباره دوره‌ها در این قسمت نمایش داده می‌شوند.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserComments;
