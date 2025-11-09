import React from "react";
import { Button } from "../../../../components/ui/button";

export const WhoIsThisForSection = (): JSX.Element => {
  const audiences = [
    {
      title: "HR Graduates\nWorking in Non-HR Roles",
      description: "If you are worried that its too late to return to HR? Helevate is the perfect gateway to reignite your HR journey"
    },
    {
      title: "HR Graduates\nStill Unplaced",
      description: "In case, you haven't found the right opportunity yet? Helvate, powered by Prosculpt will place you in the core HR job you've been aiming for"
    },
    {
      title: "Students in\nHR Domain",
      description: "Are you eager to kickstart your career in HR? Helevate is your runway to launch a thriving HR profession"
    }
  ];

  return (
    <section className="relative w-full px-5 py-12 bg-white">
      <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1d1d1d] text-[25px] text-center tracking-[0] leading-[33px] mb-2">
        Who is this
      </h2>
      <h2 className="[font-family:'Poppins',Helvetica] font-normal text-[#1d1d1d] text-[25px] text-center tracking-[0] leading-[33px] mb-12">
        Program for?
      </h2>

      <div className="flex flex-col gap-8">
        {audiences.map((audience, index) => (
          <div key={index} className="bg-white">
            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#1d1d1d] text-[18px] tracking-[0] leading-[26px] mb-3 whitespace-pre-line">
              {audience.title}
            </h3>
            <p className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-[14px] tracking-[0] leading-[22px]">
              {audience.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
