import React from "react";
import { Button } from "../../../../components/ui/button";

export const DiscountOffersSection = (): JSX.Element => {
  const offers = [
    {
      program: "LEVEL 1",
      originalPrice: "₹ 7499",
      discountedPrice: "₹ 6499"
    },
    {
      program: "LEVEL 1.5",
      originalPrice: "₹ 11999",
      discountedPrice: "₹ 9499"
    },
    {
      program: "IPT HR (In Person)",
      originalPrice: "₹ 10499",
      discountedPrice: "₹ 9499"
    }
  ];

  return (
    <section className="relative w-full px-5 py-12 bg-[#f8f9fa]">
      <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a3e6b] text-[25px] text-center tracking-[0] leading-[33px] mb-12">
        Our Discount<br />Offers
      </h2>

      <div className="space-y-6">
        {offers.map((offer, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a3e6b] text-xl text-center mb-4">
              {offer.program}
            </h3>
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="text-center">
                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#808080] text-xs mb-1">
                  Original Price
                </p>
                <p className="[font-family:'Poppins',Helvetica] font-bold text-[#131313] text-lg line-through">
                  {offer.originalPrice}
                </p>
              </div>
              <div className="text-[#f8a91e] text-2xl">→</div>
              <div className="text-center">
                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#808080] text-xs mb-1">
                  Discounted Price
                </p>
                <p className="[font-family:'Poppins',Helvetica] font-bold text-[#f8a91e] text-2xl">
                  {offer.discountedPrice}
                </p>
              </div>
            </div>
            <Button className="w-full bg-[#f8a91e] hover:bg-[#e09817] text-white rounded-lg py-4">
              <span className="[font-family:'Poppins',Helvetica] font-bold text-base">
                Get Started
              </span>
            </Button>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button className="bg-[#1a3e6b] hover:bg-[#132d4f] text-white px-8 py-4 rounded-lg">
          <span className="[font-family:'Poppins',Helvetica] font-bold text-base">
            Get a Call Back
          </span>
        </Button>
      </div>
    </section>
  );
};
