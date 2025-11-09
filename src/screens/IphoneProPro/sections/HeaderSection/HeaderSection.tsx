import React from "react";
import { Input } from "../../../../components/ui/input";
import { Button } from "../../../../components/ui/button";

export const HeaderSection = (): JSX.Element => {
  return (
    <header className="relative w-full bg-white border-b border-gray-200 px-5 py-4">
      <div className="flex items-center justify-between mb-4">
        <div className="[font-family:'Poppins',Helvetica] font-bold text-[#1a3e6b] text-lg">
          Home
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="[font-family:'Poppins',Helvetica] font-semibold text-[#1a3e6b] text-sm px-3 py-2">
            Level 1
          </Button>
          <Button variant="ghost" className="[font-family:'Poppins',Helvetica] font-semibold text-[#1a3e6b] text-sm px-3 py-2">
            Level 1.5
          </Button>
        </div>
      </div>

      <div className="relative">
        <Input
          type="text"
          placeholder="Search Keyword"
          className="w-full [font-family:'Poppins',Helvetica] text-sm"
        />
      </div>
    </header>
  );
};
