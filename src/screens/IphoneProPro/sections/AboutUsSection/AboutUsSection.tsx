import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const AboutUsSection = (): JSX.Element => {
  return (
    <section className="w-full px-5 py-0">
      <Card className="relative w-full max-w-[352px] mx-auto bg-[#f2f2f2] border-0 rounded-[38px] overflow-visible">
        <CardContent className="relative p-0 pt-[25px] pb-[15px]">
          <div className="flex flex-col items-center">
            <div className="relative w-[155px] h-[124px] flex items-center justify-center mb-[18px]">
              <div className="absolute w-[124.93px] h-[124.14px] bg-white rounded-[62.47px/62.07px] border-[1.5px] border-solid border-[#ffb93d]" />
              <img
                className="relative w-[138px] h-[121px] object-cover z-10"
                alt="Logo"
                src="/l1-logo-1-1.png"
              />
            </div>

            <div className="[font-family:'Poppins',Helvetica] font-bold text-[#092445] text-[17px] tracking-[0] leading-7 whitespace-nowrap mb-[8px]">
              LEVEL 1
            </div>

            <div className="[font-family:'Poppins',Helvetica] font-normal text-[#092445] text-[17px] tracking-[0] leading-7 whitespace-nowrap mb-[44px]">
              ₹ _____+ Taxes = ₹ _____
            </div>

            <div className="w-full px-3.5">
              <Button className="w-full h-auto bg-[#10e380] hover:bg-[#10e380]/90 rounded-[26px] py-[20px] px-4 border-0 shadow-none">
                <div className="flex flex-col items-center justify-center w-full">
                  <div className="[font-family:'Poppins',Helvetica] font-bold text-white text-[17px] text-center tracking-[0] leading-7 whitespace-nowrap">
                    Offer Discount&nbsp;&nbsp;₹_____
                  </div>
                  <div className="[font-family:'Poppins',Helvetica] font-normal text-white text-[28px] text-center tracking-[0] leading-7">
                    <span className="font-bold leading-[46px]">_____ + </span>
                    <span className="leading-[46px]">Taxes</span>
                  </div>
                </div>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
