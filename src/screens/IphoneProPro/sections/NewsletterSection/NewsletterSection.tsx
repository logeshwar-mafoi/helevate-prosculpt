import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const NewsletterSection = (): JSX.Element => {
  return (
    <div className="w-full relative">
      <Card className="bg-[#f2f2f2] border-0 rounded-[38px] overflow-visible">
        <CardContent className="relative p-0 h-[368px]">
          <div className="absolute top-[30px] left-1/2 -translate-x-1/2 w-[133px] h-[132px] z-10">
            <img className="w-full h-full" alt="Group" src="/group-374.png" />
          </div>

          <div className="absolute top-[15px] left-1/2 -translate-x-1/2 w-[143px] h-[153px] z-20">
            <img
              className="w-full h-full object-cover"
              alt="Logo"
              src="/l1-5-logo-1-1.png"
            />
          </div>

          <div className="absolute top-[167px] left-1/2 -translate-x-1/2 [font-family:'Poppins',Helvetica] font-bold text-[#092445] text-[17px] tracking-[0] leading-7 whitespace-nowrap">
            LEVEL 1.5
          </div>

          <div className="absolute top-[202px] left-1/2 -translate-x-1/2 [font-family:'Poppins',Helvetica] font-normal text-[#092445] text-[17px] tracking-[0] leading-7 whitespace-nowrap">
            ₹ _____+ Taxes= ₹ _____
          </div>

          <div className="absolute top-[246px] left-3.5 right-3.5 h-[107px] bg-[#10e380] rounded-[26px] flex flex-col items-center justify-center">
            <div className="[font-family:'Poppins',Helvetica] font-bold text-white text-[17px] text-center tracking-[0] leading-7 whitespace-nowrap">
              Offer Discount&nbsp;&nbsp;₹ _____
            </div>

            <div className="[font-family:'Poppins',Helvetica] font-normal text-white text-[28px] text-center tracking-[0] leading-7 mt-1">
              <span className="font-bold leading-[46px]">_____ + </span>
              <span className="leading-[46px]">Taxes</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
