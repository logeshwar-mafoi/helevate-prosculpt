import React from "react";
import { Button } from "../../../../components/ui/button";

export const HeroSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-5 py-12 bg-white">
      <h1 className="[font-family:'Poppins',Helvetica] font-normal text-[#1d1d1d] text-[20px] text-center tracking-[0] leading-[28px] mb-6">
        In case, you haven't found the right opportunity yet? Helvate, powered by Prosculpt will place you in the core HR job you've been aiming for
      </h1>

      <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a3e6b] text-[28px] text-center tracking-[0] leading-[38px] mb-8">
        Unlock Your Full Potential With<br />
        Ma Foi's ® HR Elevation Program
      </h2>

      <div className="flex justify-center gap-3 mb-12">
        {[...Array(5)].map((_, index) => (
          <Button key={index} className="h-auto bg-transparent border-0 shadow-none p-0">
            <div className="relative w-[60px] h-[25px]">
              <div className="absolute inset-0 bg-[#f8a91e] rounded-md" />
              <div className="absolute top-[5px] left-0 right-0 [font-family:'Poppins',Helvetica] font-semibold text-white text-[10px] text-center tracking-[0] leading-[15px] whitespace-nowrap">
                Enroll Now
              </div>
            </div>
          </Button>
        ))}
      </div>

      <div className="flex justify-center mb-8">
        <Button className="h-auto bg-[#f8a91e] hover:bg-[#e09817] text-white px-8 py-3 rounded-lg">
          <span className="[font-family:'Poppins',Helvetica] font-bold text-[15px]">
            Avail Offer
          </span>
        </Button>
      </div>
    </section>
  );
};
