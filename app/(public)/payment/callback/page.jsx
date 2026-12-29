// "use client";

// import { useAuth } from "@/context/AuthContext";
// import { useCart } from "@/context/CartContext";
// import axios from "axios";
// import { useRouter, useSearchParams } from "next/navigation";
// import { useState, useEffect } from "react";

// const paymentCallback = () => {
//   const router = useRouter();
//   const { clearCart } = useCart();
//   const { refreshUser } = useAuth();
//   const searchParams = useSearchParams();
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState({
//     success: false,
//     message: "",
//     refId: "",
//   });

//   useEffect(() => {
//     const verifyPayment = async () => {
//       const authority = searchParams.get("Authority");
//       const status = searchParams.get("Status");

//       if (!authority || !status) {
//         setLoading(false);

//         setResult({
//           success: false,
//           message: "خطا در ثبت سفارش",
//         });
//       }

//       try {
//         const response = await axios.post("/api/payment/verify", {
//           status,
//           authority,
//         });

//         setLoading(false);
//         setResult({
//           success: response.data.success,
//           message: response.data.message,
//           refId: response.data.refId || "",
//         });

//         if (response.data?.success) {
//           await refreshUser();
//           clearCart();
//         }
//       } catch (err) {
//         setLoading(false);

//         setResult({
//           success: false,
//           message: "خطا در اتصال به سرور",
//         });
//       }
//     };

//     verifyPayment();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex justify-center items-center bg-[#f5f7fb] p-5">
//         <div className="w-113 flex flex-col justify-center items-center bg-white rounded-[20px] p-11.25 text-center paymentCardShadow animate-paymentFade my-25 mx-auto border border-dashed border-[#959697]">
//           <div className="w-17.5 h-17.5 rounded-[50%] border-6 border-[#ddd] border-t-[#2563eb] mb-7.5 mx-auto animate-spin"></div>
//           <h2>در حال بررسی پرداخت...</h2>
//           <p>لطفاً چند لحظه صبر کنید.</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex justify-center items-center bg-[#f5f7fb] p-5">
//       <div className="w-113 flex flex-col justify-center items-center bg-white rounded-[20px] p-11.25 text-center paymentCardShadow animate-paymentFade my-25 mx-auto border border-dashed border-[#959697]">
//         <div
//           className={
//             result.success
//               ? "w-28 h-28 m-auto rounded-[50%] flex justify-center items-center text-[58px] text-white mb-6.25 bg-[#27ae60]"
//               : "w-28 h-28 m-auto rounded-[50%] flex justify-center items-center text-[58px] text-white mb-6.25 bg-[#e74c3c]"
//           }
//         >
//           {result.success ? "✓" : "✕"}
//         </div>

//         <h1 className="text-3xl mb-3.75">
//           {result.success ? "پرداخت موفق" : "پرداخت ناموفق"}
//         </h1>

//         <p className="text-[#666] leading-0.5 mb-7.5">{result.message}</p>

//         {result.success && result.refId && (
//           <div className="bg-[#f7f7f7] rounded-xl p-3.75 mb-7.5 flex gap-2.5 items-center">
//             شماره پیگیری
//             <strong className="text-[20px]">{result.refId}</strong>
//           </div>
//         )}

//         <button
//           className="w-full bg-[#2563eb] text-white rounded-[10px] p-3.5 cursor-pointer transition-all duration-250 text-[16px] hover:bg-[#1d4ed8]"
//           onClick={() =>
//             router.push(result.success ? "/profile/courses" : "/cart")
//           }
//         >
//           {result.success ? "مشاهده دوره‌های من" : "بازگشت به سبد خرید"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default paymentCallback;

import { Suspense } from "react";
import PaymentCallbackContent from "./PaymentCallbackContent";

const PaymentCallback = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex justify-center items-center bg-[#f5f7fb]">
          در حال بررسی پرداخت...
        </div>
      }
    >
      <PaymentCallbackContent />
    </Suspense>
  );
};

export default PaymentCallback;
