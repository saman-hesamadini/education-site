import { useEffect, useRef } from "react";

const OtpInputs = ({ otp, setOtp }) => {
  useEffect(() => {
    inputsRef.current[0].focus();
  }, []);
  const inputsRef = useRef([]);
  // const setInputRef = (index)=>{
  //   return (el)=>{
  //     inputsRef.current[index] = el
  //   }
  // }

  const changeInputHandler = (e, index) => {
    const value = e.target.value;
    if (value.length == 1) {
      const updateOtp = [...otp];
      updateOtp[index] = value;
      setOtp(updateOtp);

      if (index < 4) {
        inputsRef.current[index + 1].focus();
      }
    }
  };

  const backSpaceHandler = (e, index) => {
    if (e.key == "Backspace") {
      if (otp[index] == "" && index > 0) {
        const updateOtp = [...otp];
        updateOtp[index - 1] = "";
        setOtp(updateOtp);
        inputsRef.current[index - 1].focus();
      } else {
        const updateOtp = [...otp];
        updateOtp[index] = "";
        setOtp(updateOtp);
      }
    }
  };

  return (
    <div className="flex flex-row-reverse justify-between my-5">
      <input
        className="border border-[#ccc] w-12.5 h-12.5 rounded-lg m-1.5 text-[20px] text-center  focus:otpInputShadow focus:outline-none focus:border-[#8282825e] placeholder:text-[#9ca3af]"
        type="text"
        maxLength={1}
        inputMode="numeric"
        ref={(el) => (inputsRef.current[0] = el)}
        //ref={setInputRef(0)}
        onChange={(e) => changeInputHandler(e, 0)}
        onKeyDown={(e) => backSpaceHandler(e, 0)}
        value={otp[0]}
      />
      <input
        className="border border-[#ccc] w-12.5 h-12.5 rounded-lg m-1.5 text-[20px] text-center focus:otpInputShadow focus:outline-none focus:border-[#8282825e] placeholder:text-[#9ca3af]"
        type="text"
        maxLength={1}
        inputMode="numeric"
        ref={(el) => (inputsRef.current[1] = el)}
        //ref={setInputRef(1)}
        onChange={(e) => changeInputHandler(e, 1)}
        onKeyDown={(e) => backSpaceHandler(e, 1)}
        value={otp[1]}
      />
      <input
        className="border border-[#ccc] w-12.5 h-12.5 rounded-lg m-1.5 text-[20px] text-center focus:otpInputShadow focus:outline-none focus:border-[#8282825e] placeholder:text-[#9ca3af]"
        type="text"
        maxLength={1}
        inputMode="numeric"
        ref={(el) => (inputsRef.current[2] = el)}
        //ref={setInputRef(2)}
        onChange={(e) => changeInputHandler(e, 2)}
        onKeyDown={(e) => backSpaceHandler(e, 2)}
        value={otp[2]}
      />
      <input
        className="border border-[#ccc] w-12.5 h-12.5 rounded-lg m-1.5 text-[20px] text-center focus:otpInputShadow focus:outline-none focus:border-[#8282825e] placeholder:text-[#9ca3af]"
        type="text"
        maxLength={1}
        inputMode="numeric"
        ref={(el) => (inputsRef.current[3] = el)}
        //ref={setInputRef(3)}
        onChange={(e) => changeInputHandler(e, 3)}
        onKeyDown={(e) => backSpaceHandler(e, 3)}
        value={otp[3]}
      />
      <input
        className="border border-[#ccc] w-12.5 h-12.5 rounded-lg m-1.5 text-[20px] text-center focus:otpInputShadow focus:outline-none focus:border-[#8282825e] placeholder:text-[#9ca3af]"
        type="text"
        maxLength={1}
        inputMode="numeric"
        ref={(el) => (inputsRef.current[4] = el)}
        //ref={setInputRef(4)}
        onChange={(e) => changeInputHandler(e, 4)}
        onKeyDown={(e) => backSpaceHandler(e, 4)}
        value={otp[4]}
      />
    </div>
  );
};

export default OtpInputs;
