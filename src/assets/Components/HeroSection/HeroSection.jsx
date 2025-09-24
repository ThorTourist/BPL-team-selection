import React from 'react';
import heroImg from "../../images/hero.png";
const HeroSection = () => {
    return (
      <div
        className="hero min-h-screen max-w-[1200px] mx-auto"
        style={{
          backgroundImage:
            "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
        }}
      >
        <div className="hero-overlay p-5 md:p-0 "></div>
        <div className=" text-neutral-content text-center">
                <div className="max-w-md">
                    <img className='h-[150px] w-[150px] md:h-[100px] md:w-[100px] mx-auto border-1 p-2' src={heroImg} alt="" />
            <h1 className="mb-5 text-sm md:text-3xl font-bold inline-block">
              Assemble Your Ultimate Dream 11 Cricket Team
            </h1>
            <p className="mb-5">Beyond Boundaries Beyond Limits</p>
            <button className="btn bg-[#FF9900] text-white border-[#e17d00]">
              
              Claim Free Credit
            </button>
          </div>
        </div>
      </div>
    );
};

export default HeroSection;