import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { Textarea } from "../../../../components/ui/textarea";

export const BlogSection = (): JSX.Element => {
  return (
    <section className="w-full px-4 py-8">
      <Card className="w-full max-w-[321px] mx-auto bg-white rounded-[15px] shadow-[10px_11px_24px_#ffb93d17] border-0">
        <CardContent className="p-7 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label
                htmlFor="firstName"
                className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs tracking-[0] leading-4"
              >
                First Name
              </Label>
              <div className="relative">
                <Input
                  id="firstName"
                  className="border-0 border-b border-[#707070] rounded-none px-0 h-auto pb-1 focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="lastName"
                className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs tracking-[0] leading-4"
              >
                Last Name
              </Label>
              <div className="relative">
                <Input
                  id="lastName"
                  className="border-0 border-b border-[#707070] rounded-none px-0 h-auto pb-1 focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="email"
              className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs tracking-[0] leading-4"
            >
              Email
            </Label>
            <div className="relative">
              <Input
                id="email"
                type="email"
                className="border-0 border-b border-[#707070] rounded-none px-0 h-auto pb-1 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="contentNumber"
              className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs tracking-[0] leading-4"
            >
              Content Number
            </Label>
            <div className="relative flex items-center gap-2">
              <span className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs tracking-[0] leading-4">
                +91 :
              </span>
              <Input
                id="contentNumber"
                type="tel"
                className="border-0 border-b border-[#707070] rounded-none px-0 h-auto pb-1 flex-1 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="query"
              className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs tracking-[0] leading-4"
            >
              Query
            </Label>
            <Textarea
              id="query"
              className="bg-white rounded-[14px] border border-solid border-[#707070] opacity-[0.39] min-h-[51px] resize-none focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </div>

          <div className="flex justify-center pt-4">
            <Button className="relative bg-transparent border-0 p-0 h-auto hover:bg-transparent">
              <img
                className="w-[162px] h-[67px]"
                alt="Submit button background"
                src="/path-218.svg"
              />
              <span className="absolute inset-0 flex items-center justify-center [font-family:'Poppins',Helvetica] font-bold text-white text-[15px] tracking-[0] leading-[18px]">
                Submit
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
