import React from "react";

export const KeyReasonsSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-5 py-12 bg-[#f8f9fa]">
      <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1d1d1d] text-[25px] text-center tracking-[0] leading-[33px] mb-12">
        Key Reason To Enroll
      </h2>

      <div className="grid grid-cols-2 gap-6">
        <div className="text-center">
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#808080] text-xs mb-1">
            Flexible Online Learning
          </div>
        </div>
        <div className="text-center">
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#808080] text-xs mb-1">
            5X Core HR Job Readiness
          </div>
        </div>
        <div className="text-center">
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#808080] text-xs mb-1">
            Industry Recognized Certificate
          </div>
        </div>
        <div className="text-center">
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#808080] text-xs mb-1">
            100% Job Placement Support
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mt-8">
        <div className="text-center">
          <div className="[font-family:'Poppins',Helvetica] font-bold text-[#f8a91e] text-2xl mb-1">
            1000+
          </div>
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs">
            Students
          </div>
        </div>
        <div className="text-center">
          <div className="[font-family:'Poppins',Helvetica] font-bold text-[#f8a91e] text-2xl mb-1">
            1000+
          </div>
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs">
            Network Colleges
          </div>
        </div>
      </div>
    </section>
  );
};
