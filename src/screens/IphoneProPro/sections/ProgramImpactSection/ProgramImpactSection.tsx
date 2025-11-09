import React from "react";

export const ProgramImpactSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-5 py-12 bg-white">
      <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1d1d1d] text-[25px] text-center tracking-[0] leading-[33px] mb-12">
        Program Impact
      </h2>

      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#808080] text-sm mb-2">
            Average Salary
          </div>
          <div className="[font-family:'Poppins',Helvetica] font-bold text-[#f8a91e] text-2xl">
            3.5-7 LPA
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#808080] text-sm mb-2">
            Our Network Companies
          </div>
          <div className="[font-family:'Poppins',Helvetica] font-bold text-[#f8a91e] text-2xl">
            4000+ Companies
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#808080] text-sm mb-2">
            Skill development
          </div>
          <div className="[font-family:'Poppins',Helvetica] font-bold text-[#f8a91e] text-lg">
            Real Job Exposure in 24 core HR Topics
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="[font-family:'Poppins',Helvetica] font-normal text-[#808080] text-sm mb-2">
            Program Impact
          </div>
          <div className="[font-family:'Poppins',Helvetica] font-bold text-[#f8a91e] text-lg">
            Better Job Placement
          </div>
        </div>
      </div>

      <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#1d1d1d] text-xl text-center tracking-[0] leading-[33px] mt-12 mb-6">
        Fasttrack Your HR Career
      </h3>

      <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#1d1d1d] text-xl text-center tracking-[0] leading-[33px] mb-6">
        Our Placement Partners
      </h3>
    </section>
  );
};
