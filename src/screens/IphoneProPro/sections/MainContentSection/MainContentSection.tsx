import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const features = [
  { text: "3.5 Months" },
  { text: "Weekly 2 session x 14 weeks" },
  { text: "Evening or Saturday Slots" },
  { text: "10 hours – Foundational" },
  { text: "50 hours Work-integrated \nHR Training" },
  { text: "ProSculpt.co 1Yr - Free access", hasBold: true },
  { text: " HRMS and Job Portal access" },
];

export const MainContentSection = (): JSX.Element => {
  return (
    <section className="relative w-full py-12">
      <Card className="relative w-full max-w-[365px] mx-auto rounded-[21px] border-0 shadow-none overflow-visible">
        <div className="absolute top-0 left-0 right-0 bottom-12 rounded-[21px] [background:radial-gradient(50%_50%_at_0%_0%,rgba(255,185,61,1)_100%,rgba(251,242,118,1)_0%)]" />

        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[111px] h-[110px] bg-[#fdd054] rounded-[55.41px/55.03px]" />

        <Badge className="absolute top-[62px] -right-7 h-7 w-[139px] bg-[#06de47] hover:bg-[#06de47] rounded-[0px_18px_18px_0px] border-0 flex items-center justify-center">
          <span className="rotate-90 [font-family:'Poppins',Helvetica] font-normal text-white text-sm tracking-[0] leading-[27px] whitespace-nowrap">
            Most Prefered
          </span>
        </Badge>

        <CardContent className="relative pt-[73px] px-[17px] pb-[87px]">
          <h2 className="text-center [font-family:'Poppins',Helvetica] font-bold text-[#01123e] text-[34px] tracking-[0] leading-[normal] mb-[27px]">
            Helevate 1.5
          </h2>

          <ul className="space-y-[10px] mb-[51px]">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-[10px]">
                <span className="w-[7px] h-[7px] bg-[#8e5b00] rounded-[3.46px] mt-[10px] flex-shrink-0" />
                <span className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-sm tracking-[0] leading-[27px] whitespace-pre-line">
                  {feature.hasBold ? (
                    <>
                      <span className="leading-[18px]">
                        ProSculpt.co 1Yr -{" "}
                      </span>
                      <span className="font-bold leading-[18px]">
                        Free access
                      </span>
                    </>
                  ) : (
                    feature.text
                  )}
                </span>
              </li>
            ))}
          </ul>

          <div className="space-y-[17px]">
            <Button
              variant="outline"
              className="w-full h-[68px] rounded-[20px] border border-solid border-[#ce970c] shadow-[10px_9px_7.5px_#001a5d1c] bg-transparent hover:bg-transparent [font-family:'Poppins',Helvetica] font-bold text-[#775500] text-[29px] tracking-[0] leading-[normal]"
            >
              ₹ 8,999+ GST
            </Button>

            <Button className="w-full h-[68px] bg-white hover:bg-white rounded-[14px] shadow-[10px_9px_7.5px_#001a5d1c] [font-family:'Poppins',Helvetica] font-bold text-[#092445] text-[21px] tracking-[0] leading-9">
              Get Started
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
