import React, { useState, useEffect } from "react";
import logo from "../../assets/original.png";
import { useMutation } from "@tanstack/react-query";
import { checkStatus } from "../../service/AuthServices";
import { toast } from "react-hot-toast";

function StatusHandler({ setStep }) {
  const [email, setEmail] = useState(null);

  const { isPending, error, data, mutateAsync } = useMutation({
    mutationFn: checkStatus,
  });

  const submitHandler = async (e) => {
    e.preventDefault();

    if (email) {
      try {
        const res = await mutateAsync({ email });
        toast.success("کد تایید با موفقیت به ایمیل شما ارسال شد");
        setStep(2);
      } catch (error) {
        setStep(3);
        toast.success("شما به صفحه ثبت نام منتقل خواهید شد");
      }
    } else {
      toast.dismiss("ایمیل نادرست وارد شده است");
    }
  };

  return (
    <section className="lg:p-12 p-6 my-12 lg:my-4 lg:w-[50%] items-center justify-center mx-auto">
      <section className=" outline-0 rounded-md flex flex-col mx-auto  ">
        <img src={logo} className="md:w-[35%] mx-auto w-[60%]" />

        <span className="justify-center font-normal text-[0.75rem]  mx-auto text-[#1D375A] xl:font-bold ">
          برای ورود/ثبت نام ایمیل خود را وارد کنید
        </span>
        <form onSubmit={submitHandler} className="">
          <label htmlFor="" className="block p-1">
            <span className="text-[#1D375A] text-sm">ایمیل:</span>
          </label>
          <input
            type={"text"}
            className="text-sm border focus:border-[#86a9d7] transition-all duration-300 rounded-md outline-none mt-5 text-[#1D375A] hover:border-[#86a9d7] w-full p-2"
            placeholder={"لطفا ایمیل خود را وارد کنید"}
            onChange={(e) => setEmail(e.target.value)}
          ></input>
          <button
            type="submit"
            className="mt-5 text-[#1D375A] hover:border-[#86a9d7] border w-full p-1 rounded-md outline-none hover:shadow-sm hover:shadow-[#86a9d7] transition-all duration-300"
          >
            ورود
          </button>
        </form>
        <span className="text-[#1D375A] mt-4 text-[0.5rem] lg:text-[0.65rem] mx-auto">
          با ورود به این سایت تمامی مقررات و قوانین این سایت را میپذیرم
        </span>
      </section>
    </section>
  );
}
export default StatusHandler;
