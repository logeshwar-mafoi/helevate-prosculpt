import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card } from "../../../../components/ui/card";

export const PricingCardsSection = (): JSX.Element => {
  const pricingPlans = [
    {
      title: "Helevate 1",
      price: "₹ 6,499",
      duration: "3 Months",
      features: [
        "Weekly 2 session x 12 weeks",
        "Evening or Saturday Slots",
        "24 hours Work integrated HR Training",
        "ProSculpt.co 1 Yr Free access"
      ],
      bgColor: "bg-[#ffd966]",
      badge: null
    },
    {
      title: "Helevate 1.5",
      price: "₹ 9,499",
      duration: "3.5 Months",
      features: [
        "Weekly 2 session x 14 weeks",
        "Evening or Saturday Slots",
        "10 hours Foundational",
        "50 hours Work integrated HR Training",
        "ProSculpt.co 1Yr Free access",
        "HRMS and Job Portal access"
      ],
      bgColor: "bg-[#ffd966]",
      badge: "Most Preferred"
    },
    {
      title: "Helevate 2.0",
      price: "₹ 9,499",
      duration: "3.5 Months",
      features: [
        "Weekly 2 session x 14 weeks",
        "Evening or Saturday Slots",
        "10 hours Foundational",
        "50 hours Work integrated HR Training",
        "ProSculpt.co 1Yr Free access",
        "HRMS and Job Portal access",
        "Assessments",
        "ProSculpt.co 1Yr Free access"
      ],
      bgColor: "bg-[#ffd966]",
      badge: null
    },
    {
      title: "Helevate IPT HRM",
      price: "₹ 9,499",
      duration: "5 Days",
      features: [
        "IPT Industry Paper Training",
        "Duration : 30 hrs",
        "Mode: Offline",
        "Pre / Post Assessments after each topics.",
        "Weekly Any 5 Days sessions",
        "LMS access for pre reading material/post reading material",
        "Assessments",
        "ProSculpt.co 1Yr Free access"
      ],
      bgColor: "bg-[#ffd966]",
      badge: null
    },
    {
      title: "Helevate VS",
      price: "₹ 9,499",
      duration: "5 Days",
      features: [
        "VS Value Staffing",
        "Duration : 30 hrs",
        "Mode: Offline",
        "Pre / Post Assessments after each topics.",
        "Weekly Any 5 Days sessions",
        "LMS access for pre reading material/post reading material",
        "Assessments",
        "ProSculpt.co 1Yr Free access"
      ],
      bgColor: "bg-[#ffd966]",
      badge: null
    },
    {
      title: "Helevate OPS",
      price: "₹ 9,499",
      duration: "5 Days",
      features: [
        "OPS Operations",
        "Duration : 30 hrs",
        "Mode: Offline",
        "Pre / Post Assessments after each topics.",
        "Weekly Any 5 Days sessions",
        "LMS access for pre reading material/post reading material",
        "Assessments",
        "ProSculpt.co 1Yr Free access"
      ],
      bgColor: "bg-[#ffd966]",
      badge: null
    }
  ];

  return (
    <section className="relative w-full px-5 py-12 bg-white">
      <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1d1d1d] text-[25px] text-center tracking-[0] leading-[33px] mb-12">
        Our Programs
      </h2>

      <div className="grid grid-cols-1 gap-6">
        {pricingPlans.map((plan, index) => (
          <Card key={index} className={`${plan.bgColor} border-0 rounded-xl p-6 shadow-lg relative`}>
            {plan.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#f8a91e] text-white px-4 py-1 rounded-full">
                <span className="[font-family:'Poppins',Helvetica] font-bold text-xs">
                  {plan.badge}
                </span>
              </div>
            )}
            <div className="flex items-center justify-center mb-2">
              <span className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs">
                4.8 Students Review
              </span>
            </div>
            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a3e6b] text-2xl text-center mb-2">
              {plan.title}
            </h3>
            <div className="bg-white rounded-lg p-3 mb-4">
              <p className="[font-family:'Poppins',Helvetica] font-bold text-[#775500] text-3xl text-center">
                {plan.price}
              </p>
            </div>
            <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#131313] text-sm text-center mb-4">
              {plan.duration}
            </p>
            <ul className="space-y-2 mb-6">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#8e5b00] mt-1">•</span>
                  <span className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-xs leading-[18px]">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
            <Button className="w-full bg-white hover:bg-gray-100 text-[#092445] rounded-lg py-6 shadow-md">
              <span className="[font-family:'Poppins',Helvetica] font-bold text-xl">
                Get Started
              </span>
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
};
