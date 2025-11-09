import React from "react";
import { Input } from "../../../../components/ui/input";
import { Textarea } from "../../../../components/ui/textarea";
import { Button } from "../../../../components/ui/button";
import { Label } from "../../../../components/ui/label";

export const ContactSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-5 py-12 bg-white">
      <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a3e6b] text-[25px] text-center tracking-[0] leading-[33px] mb-12">
        When, yet unlock?<br />
        Unlock Your Full Potential With<br />
        Ma Foi's ® HR Elevation Program
      </h2>

      <form className="space-y-6">
        <div>
          <Label htmlFor="email" className="[font-family:'Poppins',Helvetica] font-semibold text-[#131313] text-sm mb-2 block">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="w-full [font-family:'Poppins',Helvetica]"
          />
        </div>

        <div>
          <Label htmlFor="firstName" className="[font-family:'Poppins',Helvetica] font-semibold text-[#131313] text-sm mb-2 block">
            First Name
          </Label>
          <Input
            id="firstName"
            type="text"
            placeholder="Enter your first name"
            className="w-full [font-family:'Poppins',Helvetica]"
          />
        </div>

        <div>
          <Label htmlFor="lastName" className="[font-family:'Poppins',Helvetica] font-semibold text-[#131313] text-sm mb-2 block">
            Last Name
          </Label>
          <Input
            id="lastName"
            type="text"
            placeholder="Enter your last name"
            className="w-full [font-family:'Poppins',Helvetica]"
          />
        </div>

        <div>
          <Label htmlFor="contactNumber" className="[font-family:'Poppins',Helvetica] font-semibold text-[#131313] text-sm mb-2 block">
            Contact Number
          </Label>
          <div className="flex gap-2">
            <Input
              type="text"
              value="+91"
              disabled
              className="w-16 [font-family:'Poppins',Helvetica]"
            />
            <Input
              id="contactNumber"
              type="tel"
              placeholder="Enter your contact number"
              className="flex-1 [font-family:'Poppins',Helvetica]"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="query" className="[font-family:'Poppins',Helvetica] font-semibold text-[#131313] text-sm mb-2 block">
            Query
          </Label>
          <Textarea
            id="query"
            placeholder="Enter your query"
            rows={4}
            className="w-full [font-family:'Poppins',Helvetica]"
          />
        </div>

        <Button className="w-full bg-[#f8a91e] hover:bg-[#e09817] text-white rounded-lg py-4">
          <span className="[font-family:'Poppins',Helvetica] font-bold text-base">
            Submit
          </span>
        </Button>
      </form>
    </section>
  );
};
