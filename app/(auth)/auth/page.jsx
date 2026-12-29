// "use client";

// import OtpInputs from "@/components/features/auth/OtpInputs";
// import Loader from "@/components/shared/loader/Loader";
// import { useAuth } from "@/context/AuthContext";
// import axios from "axios";
// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import toast from "react-hot-toast";
// import { IoMdArrowRoundBack } from "react-icons/io";

// const AuthPage = () => {
//   const [phone, setPhone] = useState("");
//   const [isCodeSent, setIsCodeSent] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isResendDisabled, setIsResendDisabled] = useState(true);
//   const [timer, setTimer] = useState(120);
//   const [otp, setOtp] = useState(["", "", "", "", ""]);
//   const router = useRouter();

//   const isPhoneValid = (phone) => /^09\d{9}$/.test(phone);

//   const { setUser } = useAuth();

//   const sendOtpCodeHandler = async () => {
//     setIsLoading(true);
//     try {
//       const response = await axios.post("/api/auth/sms/send", { phone });
//       console.log(response);
//       if (response.data?.success) {
//         setIsCodeSent(true);
//         toast.success("کد تایید با موفقیت ارسال شد");
//       }
//     } catch (err) {
//       console.log(err.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const confirmOtpCodeHandler = async () => {
//     const otpCode = otp.join("");
//     try {
//       setIsLoading(true);
//       const response = await axios.post("/api/auth/sms/verify", {
//         phone,
//         otpCode,
//       });
//       if (response.data?.success) {
//         setUser(response.data.user);
//         if (response.data?.user?.role == "admin") {
//           // window.location.href = "/admin/dashboard";
//           router.push("/admin/dashboard");
//         } else if (response.data?.user?.role == "user") {
//           // window.location.href = "/profile";
//           router.push("/profile");
//         }
//         toast.success("با موفقیت وارد شدید");
//       }
//     } catch (err) {
//       if (err.response?.status == 401) {
//         toast.error("کد وارد شده نادرست می باشد");
//       } else if (err.response?.status == 410) {
//         toast.error("کد وارد شده منقضی می باشد");
//       } else {
//         toast.error(
//           "خطایی سمت سرور رخ داده ، لطفا دقایقی دیگر دوباره تلاش کنید",
//         );
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const backToPhoneHandler = () => {
//     setOtp(["", "", "", "", ""]);
//     setTimer(120);
//     setIsCodeSent((prev) => !prev);
//     setPhone("");
//   };

//   const resendCodeHandler = async () => {
//     try {
//       const response = await axios.post("/api/auth/sms/send", { phone });
//       console.log(response);
//       if (response.data?.success) {
//         toast.success("کد تایید با موفقیت ارسال شد");
//         setOtp(["", "", "", "", ""]);
//         setTimer(120);
//       }
//     } catch (err) {
//       console.log(err.message);
//     }
//   };

//   const isOtpComplete = otp.every((value) => value !== "");

//   // useEffect(() => {
//   //   let interval;
//   //   if (isCodeSent && timer > 0) {
//   //     interval = setInterval(() => {
//   //       setTimer((timer) => timer - 1);
//   //     }, 1000);

//   //     return () => clearInterval(interval);
//   //   } else {
//   //     console.log("timer is out");
//   //   }
//   // }, [isCodeSent, timer]);

//   useEffect(() => {
//     if (!isCodeSent) return;

//     const interval = setInterval(() => {
//       setTimer((prev) => {
//         if (prev <= 1) {
//           clearInterval(interval);
//           setIsResendDisabled(false);
//           return 0;
//         }

//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [isCodeSent, timer]);

//   return (
//     <>
//       <div className="flex justify-center h-screen bg-[rgb(243,244,246)]">
//         <div className="h-screen w-3/5"></div>
//         <div className="bg-white w-[350] fixed top-1/2 left-1/2 py-10 px-[25] transform -translate-1/2 rounded-[10]">
//           {!isCodeSent && (
//             <>
//               <h2 className="font-bold text-center text-[rgb(50,49,49)] text-2xl mb-4">
//                 سامان حسام الدینی
//               </h2>
//               <h3 className="font-semibold text-lg text-[rgb(61,61,61)] mb-3.5">
//                 ورود | ثبت نام
//               </h3>
//               <p className="text-[rgb(123,123,123)] text-[15px] mb-2.5">
//                 لطفا شماره موبایل خود را وارد کنید
//               </p>
//               <input
//                 type="text"
//                 value={phone}
//                 className="w-full p-2.5 mt-5 text-[16px] border-none outline-none bg-[rgb(243,244,246)] rounded-lg"
//                 onChange={(e) => setPhone(e.target.value)}
//                 placeholder="شماره موبایل"
//               />
//               {isLoading ? (
//                 <Loader />
//               ) : (
//                 <button
//                   className="cursor-pointer w-full mt-5 p-2.5 text-[16px] bg-[#3f64ff] text-white rounded-lg disabled:bg-[#ccc] disabled:cursor-not-allowed"
//                   onClick={sendOtpCodeHandler}
//                   disabled={!isPhoneValid(phone)}
//                 >
//                   ورود
//                 </button>
//               )}
//             </>
//           )}
//           {isCodeSent && (
//             <>
//               <h2 className="font-bold text-center text-2xl">
//                 سامان حسام الدینی
//               </h2>
//               <div
//                 className="border border-gray-400 w-7.5 h-7.5 flex justify-center items-center p-1.5 rounded-lg cursor-pointer mr-auto mb-2.5 text-[rgb(78,78,78)]"
//                 onClick={backToPhoneHandler}
//               >
//                 <IoMdArrowRoundBack size="20px" />
//               </div>
//               <p className="text-[rgb(123,123,123)] text-[15px] mb-2.5">
//                 کد تایید برای شماره {phone} ارسال شد
//               </p>
//               <h2 className="font-semibold">کد تایید را وارد کنید</h2>
//               <OtpInputs otp={otp} setOtp={setOtp} />
//               {isLoading ? (
//                 <Loader />
//               ) : (
//                 <button
//                   className="w-full cursor-pointer py-2.5 px-5 text-[16px] bg-[#4caf50] text-white rounded-lg disabled:bg-[#ccc] disabled:cursor-not-allowed"
//                   onClick={confirmOtpCodeHandler}
//                   disabled={!isOtpComplete}
//                 >
//                   تایید و ورود
//                 </button>
//               )}
//               <div className="mt-5">
//                 {timer > 0 ? (
//                   <p className="cursor-pointer text-[#555] text-[13px]">
//                     ارسال مجدد کد تا {timer} ثانیه دیگر
//                   </p>
//                 ) : (
//                   <p
//                     className="cursor-pointer text-[#3f64ff] text-center"
//                     onClick={resendCodeHandler}
//                     disabled={isResendDisabled}
//                   >
//                     دریافت مجدد کد تایید
//                   </p>
//                 )}
//               </div>
//             </>
//           )}
//         </div>
//         <div className="h-screen w-1/2 rounded-tr-[200px] rounded-br-[700px] bg-[linear-gradient(270deg,#ff5f6d,#ffc371,#47c6ff,#6a11cb)] bg-size-[600%_600%] animate-gradientMove"></div>
//       </div>
//     </>
//   );
// };

// export default AuthPage;

"use client";

import OtpInputs from "@/components/features/auth/OtpInputs";
import Loader from "@/components/shared/loader/Loader";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { IoMdArrowRoundBack } from "react-icons/io";

const AuthPage = () => {
  const [phone, setPhone] = useState("");
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [timer, setTimer] = useState(120);
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const router = useRouter();

  // تبدیل اعداد فارسی و عربی به انگلیسی
  const normalizePhone = (value) => {
    return value
      .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
      .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
  };

  const isPhoneValid = (phone) => /^09\d{9}$/.test(phone);

  const { setUser } = useAuth();

  const sendOtpCodeHandler = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post("/api/auth/sms/send", { phone });
      console.log(response);
      if (response.data?.success) {
        setIsCodeSent(true);
        toast.success("کد تایید با موفقیت ارسال شد");
      }
    } catch (err) {
      console.log(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const confirmOtpCodeHandler = async () => {
    const otpCode = otp.join("");
    try {
      setIsLoading(true);
      const response = await axios.post("/api/auth/sms/verify", {
        phone,
        otpCode,
      });
      if (response.data?.success) {
        setUser(response.data.user);
        if (response.data?.user?.role == "admin") {
          router.push("/admin/dashboard");
        } else if (response.data?.user?.role == "user") {
          router.push("/profile");
        }
        toast.success("با موفقیت وارد شدید");
      }
    } catch (err) {
      if (err.response?.status == 401) {
        toast.error("کد وارد شده نادرست می باشد");
      } else if (err.response?.status == 410) {
        toast.error("کد وارد شده منقضی می باشد");
      } else {
        toast.error(
          "خطایی سمت سرور رخ داده ، لطفا دقایقی دیگر دوباره تلاش کنید",
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const backToPhoneHandler = () => {
    setOtp(["", "", "", "", ""]);
    setTimer(120);
    setIsCodeSent((prev) => !prev);
    setPhone("");
  };

  const resendCodeHandler = async () => {
    try {
      const response = await axios.post("/api/auth/sms/send", { phone });
      console.log(response);
      if (response.data?.success) {
        toast.success("کد تایید با موفقیت ارسال شد");
        setOtp(["", "", "", "", ""]);
        setTimer(120);
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  const isOtpComplete = otp.every((value) => value !== "");

  useEffect(() => {
    if (!isCodeSent) return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsResendDisabled(false);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isCodeSent, timer]);

  return (
    <>
      <div className="flex justify-center h-screen bg-[rgb(243,244,246)]">
        <div className="h-screen w-3/5"></div>
        <div className="bg-white w-[350] fixed top-1/2 left-1/2 py-10 px-[25] transform -translate-1/2 rounded-[10]">
          {!isCodeSent && (
            <>
              <h2 className="font-bold text-center text-[rgb(50,49,49)] text-2xl mb-4">
                سایت آموزشی سام لرن
              </h2>
              <h3 className="font-semibold text-lg text-[rgb(61,61,61)] mb-3.5">
                ورود | ثبت نام
              </h3>
              <p className="text-[rgb(123,123,123)] text-[15px] mb-2.5">
                لطفا شماره موبایل خود را وارد کنید
              </p>
              <input
                type="text"
                value={phone}
                className="w-full p-2.5 mt-5 text-[16px] border-none outline-none bg-[rgb(243,244,246)] rounded-lg"
                onChange={(e) => setPhone(normalizePhone(e.target.value))}
                placeholder="شماره موبایل"
              />
              {isLoading ? (
                <Loader />
              ) : (
                <button
                  className="cursor-pointer w-full mt-5 p-2.5 text-[16px] bg-[#3f64ff] text-white rounded-lg disabled:bg-[#ccc] disabled:cursor-not-allowed"
                  onClick={sendOtpCodeHandler}
                  disabled={!isPhoneValid(phone)}
                >
                  ورود
                </button>
              )}
            </>
          )}
          {isCodeSent && (
            <>
              <h2 className="font-bold text-center text-2xl">
                سایت آموزشی سام لرن
              </h2>
              <div
                className="border border-gray-400 w-7.5 h-7.5 flex justify-center items-center p-1.5 rounded-lg cursor-pointer mr-auto mb-2.5 text-[rgb(78,78,78)]"
                onClick={backToPhoneHandler}
              >
                <IoMdArrowRoundBack size="20px" />
              </div>
              <p className="text-[rgb(123,123,123)] text-[15px] mb-2.5">
                کد تایید برای شماره {phone} ارسال شد
              </p>
              <h2 className="font-semibold">کد تایید را وارد کنید</h2>
              <OtpInputs otp={otp} setOtp={setOtp} />
              {isLoading ? (
                <Loader />
              ) : (
                <button
                  className="w-full cursor-pointer py-2.5 px-5 text-[16px] bg-[#4caf50] text-white rounded-lg disabled:bg-[#ccc] disabled:cursor-not-allowed"
                  onClick={confirmOtpCodeHandler}
                  disabled={!isOtpComplete}
                >
                  تایید و ورود
                </button>
              )}
              <div className="mt-5">
                {timer > 0 ? (
                  <p className="cursor-pointer text-[#555] text-[13px]">
                    ارسال مجدد کد تا {timer} ثانیه دیگر
                  </p>
                ) : (
                  <p
                    className="cursor-pointer text-[#3f64ff] text-center"
                    onClick={resendCodeHandler}
                    disabled={isResendDisabled}
                  >
                    دریافت مجدد کد تایید
                  </p>
                )}
              </div>
            </>
          )}
        </div>
        <div className="h-screen w-1/2 rounded-tr-[200px] rounded-br-[700px] bg-[linear-gradient(270deg,#ff5f6d,#ffc371,#47c6ff,#6a11cb)] bg-size-[600%_600%] animate-gradientMove"></div>
      </div>
    </>
  );
};

export default AuthPage;
