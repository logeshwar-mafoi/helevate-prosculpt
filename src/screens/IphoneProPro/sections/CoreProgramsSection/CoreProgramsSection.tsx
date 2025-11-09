import React from "react";

export const CoreProgramsSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-5 py-12">
      <h2 className="[font-family:'Poppins',Helvetica] font-normal text-[#1d1d1d] text-[25px] text-center tracking-[0] leading-[33px] mb-2">
        Our Core
      </h2>
      <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1d1d1d] text-[25px] text-center tracking-[0] leading-[33px] mb-12">
        Programs
      </h2>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="text-center">
          <div className="[font-family:'Poppins',Helvetica] font-bold text-[#1a3e6b] text-sm mb-1">
            Helevate
          </div>
          <div className="[font-family:'Poppins',Helvetica] font-bold text-[#1a3e6b] text-sm">
            Level 1
          </div>
        </div>
        <div className="text-center">
          <div className="[font-family:'Poppins',Helvetica] font-bold text-[#1a3e6b] text-sm mb-1">
            Helevate
          </div>
          <div className="[font-family:'Poppins',Helvetica] font-bold text-[#1a3e6b] text-sm">
            Level 1.5
          </div>
        </div>
        <div className="text-center">
          <div className="[font-family:'Poppins',Helvetica] font-bold text-[#1a3e6b] text-sm">
            IPT HR
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="flex flex-col items-center">
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs text-center leading-[18px]">
            12 weeks (24 hours)
          </div>
        </div>
        <div className="flex flex-col items-center">
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs text-center leading-[18px]">
            (60 hours)
          </div>
        </div>
        <div className="flex flex-col items-center">
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs text-center leading-[18px]">
            (30 hours of Industry Paper Training)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="flex flex-col items-center">
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs text-center leading-[18px]">
            Weekly 1 hr x 2 classes in the Evening or Saturday
          </div>
        </div>
        <div className="flex flex-col items-center">
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs text-center leading-[18px]">
            Weekly 2 hrs 2 classes in the Evening or Saturday
          </div>
        </div>
        <div className="flex flex-col items-center">
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs text-center leading-[18px]">
            Daily 6 hrs 5 classes in a Week
          </div>
        </div>
      </div>
    </section>
  );
};
