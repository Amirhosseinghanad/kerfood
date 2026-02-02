import React, { useState, useEffect } from "react";
import Header from "../ui/header";
import img from "../assets/pizza.jpg";
const HomePage = () => {
  return (
    <section>
      <Header />
      <section className="px-14 py-5">
        <section className="relative w-full h-[300px] md:h-[500px]">
          <div class="absolute inset-0 w-full h-full object-cover bg-black/50 rounded-lg pointer-events-none"></div>
          <img src={img} className="w-full h-full object-cover rounded-xl" />
          <div className=" flex justify-center w-[50%]">
            <div className="absolute inset-0 text-white w-[50%] mx-auto mt-[7rem]">
              <span className="font-bold text-[8px] md:text-lg  block mx-auto justify-center items-centerss">
                خرید بهترین و با کیفیت ترین پیتزا ها از ما
              </span>
              <span className="text-[5px]"> 
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
                استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
                در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد
                نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد،
                کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان
                جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را
                برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در
                زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و
                دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و
                زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات
                پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.
              </span>
            </div>
          </div>
        </section>
      </section>
    </section>
  );
};

export default HomePage;
