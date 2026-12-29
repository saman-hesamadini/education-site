import Link from "next/link";
import { FaUserGraduate } from "react-icons/fa6";

const CourseCard = (props) => {
  return (
    <div className="w-67.5 courseCardShadow rounded-[10px] relative group hover:transition-all hover:duration-400 hover:scale-105 border border-gray-200">
      <Link href={`/courses/${props.slug}`}>
        <div className="w-full">
          <img
            className="rounded-t-[10px] w-full  h-40"
            src={props.thumbnail}
          />
        </div>
      </Link>
      <div className="py-2.5 px-3.75">
        <div className="text-[18px] font-semibold h-13.75 mb-2.5 cursor-pointer">
          <Link href={`/courses/${props.slug}`}>
            <h2>{props.title}</h2>
          </Link>
        </div>
        <div className="text-[rgb(55,65,81)] line-clamp-2 overflow-hidden text-ellipsis text-sm mb-2.5">
          توی این دوره آموزشی میخوام به زبان خیلی ساده ریکت رو با مثال های خیلی
          زیاد و به صورت پروژه محور بهتون آموزش بدم
        </div>
        <div className="courseTeacher">سامان حسام الدینی</div>
      </div>
      <div className="min-h-14 p-3.75 flex justify-between items-center border-t border-[rgba(128,128,128,0.157)]">
        <div className="flex items-start gap-2">
          <FaUserGraduate />
          <span className=" text-gray-700">{props.studentsCount}</span>
        </div>
        <div className="flex items-center">
          {props.isFree ? (
            <span>رایگان</span>
          ) : props.discountPrice ? (
            <div className="flex flex-col items-end justify-center leading-tight">
              <del className="text-xs text-red-400">
                {props.price.toLocaleString()}
              </del>
              <span>{props.discountPrice.toLocaleString()} تومان</span>
            </div>
          ) : (
            <span>{props.price.toLocaleString()} تومان</span>
          )}
        </div>
      </div>
      {props.discountPrice && !props.isFree && (
        <div className="absolute -top-2.75 -left-2.75 flex h-13.75 w-13.5 items-center justify-center -rotate-30 group-hover:transition-all group-hover:duration-300 group-hover:rotate-2">
          <img
            src="/images/discount_badge.png"
            alt=""
            className="absolute h-full w-full"
          />
          <div className="z-10 flex flex-col items-center text-[11px] text-white">
            <p>% {discountPercent(props.price, props.discountPrice)}</p>
            <p>تخفیف</p>
          </div>
        </div>
      )}
    </div>
  );
};
const discountPercent = (price, discountPrice) => {
  return Math.round(((price - discountPrice) / price) * 100).toLocaleString(
    "fa",
  );
};

export default CourseCard;
