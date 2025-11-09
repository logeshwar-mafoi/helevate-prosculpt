import React from "react";

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="relative w-full bg-[#1a3e6b] px-5 py-12">
      <div className="text-center mb-8">
        <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-xl mb-4">
          MAFOI Management Consultants Ltd
        </h3>
        <p className="[font-family:'Poppins',Helvetica] font-normal text-white text-sm leading-[24px]">
          India's leading HR services provider since 1992
        </p>
      </div>

      <div className="space-y-4 mb-8">
        <div className="text-center">
          <p className="[font-family:'Poppins',Helvetica] font-semibold text-white text-sm mb-1">
            Call us now:
          </p>
          <p className="[font-family:'Poppins',Helvetica] font-normal text-white text-sm">
            +91 XX XXXX XXXX
          </p>
        </div>

        <div className="text-center">
          <p className="[font-family:'Poppins',Helvetica] font-semibold text-white text-sm mb-1">
            Email us:
          </p>
          <p className="[font-family:'Poppins',Helvetica] font-normal text-white text-sm">
            info@mafoi.com
          </p>
        </div>
      </div>

      <div className="border-t border-white/20 pt-6">
        <p className="[font-family:'Poppins',Helvetica] font-normal text-white/70 text-xs text-center">
          © 2024 MAFOI Management Consultants Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
