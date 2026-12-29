"use client";

import Link from "next/link";
import { FaTrash, FaShoppingCart, FaArrowLeft } from "react-icons/fa";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

const Cart = () => {
  const { cart, totalPrice, removeFromCart, clearCart } = useCart();
  //const { refreshUser } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!cart.length) {
      return toast.error("سبد خرید شما خالی است");
    }

    try {
      //1-ساخت سفارش
      const ordersResponse = await axios.post("/api/orders", {
        courseIds: cart.map((course) => course._id),
      });

      if (!ordersResponse.data?.success) {
        return toast.error("خطا هنگام ثبت سفارش");
      }

      //2-درخواست لینک پرداخت
      toast.success("در حال انتقال به درگاه خرید ...");

      const paymentResponse = await axios.post("/api/payment/request", {
        orderId: ordersResponse.data?.orderId,
      });

      if (!paymentResponse.data?.success) {
        return toast.error("خطا در انتقال به درگاه پرداخت");
      }

      const paymentUrl = paymentResponse.data?.paymentUrl;

      router.push(paymentUrl);

      //await refreshUser();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "خطایی در انتقال به درگاه پرداخت",
      );
    }
  };

  if (cart.length === 0) {
    return (
      <div className="h-[calc(100vh-101px)] text-center py-24 px-8 bg-white rounded-[20px] emptyCartShadow flex flex-col justify-center items-center">
        <FaShoppingCart size={80} color="#cbd5e1" />
        <h2 className="text-[32px] mt-8 mb-4 text-[#1e293b]">
          سبد خرید شما خالی است
        </h2>
        <p className="text-[#64748b] text-[19.2px] mb-8">
          هنوز دوره‌ای به سبد خرید اضافه نکرده‌اید.
        </p>
        <Link
          href="/header/courses"
          className="bg-[#3b82f6] text-white py-4 px-10 rounded-[50px] font-bold text-[19.2px] transition-all duration-300 hover:bg-[#2563eb] transform -translate-y-0.75"
        >
          مشاهده دوره‌ها
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-300 my-12 mx-auto py-0 px-8 [direction:rtl] max-[768px]:px-4">
      <div className="flex justify-between items-center mb-12 flex-wrap gap-4">
        <h1 className="text-[40px] font-bold text-[#1e293b]">سبد خرید</h1>
        <Link
          href="/courses"
          className="flex items-center gap-[12.8] text-[#3b82f6] font-semibold text-[17.6px] transition-colors duration-300 hover:text-[#2563eb]"
        >
          <FaArrowLeft />
          ادامه خرید
        </Link>
      </div>

      <div className="grid grid-cols-[1fr_380px] gap-12 max-[992px]:grid-cols-1">
        <div className="flex flex-col gap-6">
          {cart.map((course) => (
            <div
              key={course._id}
              className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex items-center gap-6 transition-transform duration-300 hover:transform -translate-y-1 max-[768px]:flex-col max-[768px]:items-start max-[768px]:gap-4"
            >
              <div className="thumbnailShadow overflow-hidden rounded-xl shrink">
                <Image
                  src={course.thumbnail || "/images/default-course.jpg"}
                  alt={course.title}
                  width={120}
                  height={80}
                  className="w-25 h-auto rounded-[10px]"
                />
              </div>

              <div className="flex-1">
                <h3 className="flex gap-6 text-[#64748b] text-[15.2px]">
                  {course.title}
                </h3>
              </div>

              <div className="text-lg font-bold text-[#10b981] whitespace-nowrap max-[768px]:justify-end">
                {(course.discountPrice || course.price)?.toLocaleString()} تومان
              </div>

              <button
                onClick={() => removeFromCart(course._id)}
                className="bg-[#ef4444] text-white w-11 h-11 rounded-[50%] cursor-pointer flex justify-center items-center transition-all duration-300 hover:bg-[#dc2626] transform scale-110 max-[768px]:justify-end"
                aria-label="حذف از سبد"
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-[20px] p-8 cartSummaryShadow h-fit sticky top-30 max-[992px]:static">
          <div className="flex justify-between items-center pb-6 border-b-2 border-[#e2e8f0] mb-6">
            <h3 className="text-xl font-bold text-[#1e293b] m-0">
              خلاصه سبد خرید
            </h3>
            <p className="text-[#64748b] m-0">{cart.length} دوره</p>
          </div>

          <div className="mb-6">
            <div className="flex justify-between py-3.25 px-0 text-[#334155]">
              <span>مجموع قیمت</span>
              <span>{totalPrice.toLocaleString()} تومان</span>
            </div>
            {/* اگر تخفیف کلی داشتی، اینجا اضافه کن */}
          </div>

          <div className="flex justify-between py-6 px-0 border-t-2 border-[#e2e8f0] text-[#1e293b] font-bold text-xl">
            <span>پرداخت نهایی</span>
            <span className="text-[#10b981]">
              {totalPrice.toLocaleString()} تومان
            </span>
          </div>

          <button
            onClick={handleCheckout}
            disabled={loading}
            className="w-full bg-linear-to-r from-[#10b981] to-[#059669] text-white py-2.5 px-5 rounded-[50px] text-lg font-bold cursor-pointer transition-all duration-300 mt-4 enabled:hover:-translate-y-0.75 enabled:hover:shadow-[0_10px_30px_rgba(16,185,129,0.4)] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "در حال پردازش..." : "تکمیل خرید"}
          </button>

          <p className="text-center mt-6 text-[#64748b] text-[15.2px]">
            پرداخت امن با درگاه معتبر
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
