import React from "react";
import img from "../assets/original.png";
import { Link } from "react-router";

const Header = () => {
  return (
    <section className="flex mx-auto m-4 justify-around items-center">
      <div>
        <img src={img} className="w-[6rem]" />
      </div>
      <ul className="hidden lg:block  justify-around">
        <div className="flex justify-around">
          <li className="mx-[0.75rem] hover:bg-[#1D375A] transition-all duration-300 p-[0.5rem] rounded-md cursor-pointer hover:text-[#fff] ">
            خانه
          </li>
          <li className="mx-[0.75rem] hover:bg-[#1D375A] transition-all duration-300 p-[0.5rem] rounded-md cursor-pointer hover:text-[#fff] ">
            لیست غذا
          </li>
          <li className="mx-[0.75rem] hover:bg-[#1D375A] transition-all duration-300 p-[0.5rem] rounded-md cursor-pointer hover:text-[#fff] ">
            وبلاگ
          </li>
          <li className="mx-[0.75rem] hover:bg-[#1D375A] transition-all duration-300 p-[0.5rem] rounded-md cursor-pointer hover:text-[#fff] ">
            درباره ما
          </li>
        </div>
      </ul>
      <div></div>
      <button className="hidden lg:block bg-[#1D375A] text-[#fff] p-2 transition-all duration-300 hover:bg-[#86a9d7] rounded-md">
        <Link to="/Auth" className="text-[15px]">
          ورود به حساب کاربری
        </Link>
      </button>
    </section>
  );
};

export default Header;
