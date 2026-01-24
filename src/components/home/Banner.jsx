
import Image from "next/image";
import React from "react";

const Banner = () => {
  return (
    <div className="flex flex-col-reverse md:flex-row justify-between items-center">
      <div className="flex-1 space-y-5 text-center md:text-left">
        <h2 className={`text-6xl font-bold leading-20`}>
          Give your child a <span className="text-primary">beautiful future</span>
        </h2>
        <p className="">Buy Every toy with up to 15% Discount</p>
        <button className="btn btn-primary btn-outline">Expore Products</button>
      </div>
      <div className="flex-1">
        <Image
          alt="Buy Every toy with up to 15% Discount"
          src={"/assets/hero.png"}
          width={500}
          height={400}
        ></Image>
      </div>
    </div>
  );
};

export default Banner;
