import React from "react";

export const WhyChooseSection = (): JSX.Element => {
  const benefits = [
    { icon: "📚", title: "5X Increase in HR Job Readiness" },
    { icon: "🎓", title: "Industry Credible Certification" },
    { icon: "💻", title: "Premium HR Tech Tools Access" },
    { icon: "📊", title: "30+ Real-World Case Studies" },
    { icon: "⏰", title: "Evening / Saturday Flexible Classes" },
    { icon: "📖", title: "Access to complete Reading Material (1 year)" }
  ];

  const reasons = [
    "Comprehensive / Holistic Curriculum",
    "Competitive Pricing",
    "Tailor Made Experiential Training",
    "Industry Expert Driven Program",
    "Networking Opportunities",
    "Priority Career Support"
  ];

  return (
    <section className="relative w-full px-5 py-12 bg-white">
      <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1d1d1d] text-[25px] text-center tracking-[0] leading-[33px] mb-2">
        Why Choose
      </h2>
      <h2 className="[font-family:'Poppins',Helvetica] font-normal text-[#1d1d1d] text-[25px] text-center tracking-[0] leading-[33px] mb-12">
        Helevate?
      </h2>

      <div className="grid grid-cols-2 gap-4 mb-12">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm">
            <div className="text-3xl mb-2">{benefit.icon}</div>
            <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#1d1d1d] text-xs leading-[18px]">
              {benefit.title}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {reasons.map((reason, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className="w-2 h-2 bg-[#f8a91e] rounded-full mt-2 flex-shrink-0" />
            <p className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-sm leading-[22px]">
              {reason}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
