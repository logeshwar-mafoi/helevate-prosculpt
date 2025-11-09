import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const teamMembers = [
  {
    name: "K. Pandia Rajan (KPR)",
    title: "Exec. Chairman",
    company: "CIEL HR Group",
    image: "/image-12.png",
  },
  {
    name: "Aditya Narayan Mishra",
    title: "MD & CEO",
    company: "CIEL HR",
    image: "/image-13.png",
  },
  {
    name: "Santhosh Nair",
    title: "Co - Founder & COO",
    company: "CIEL HR",
    image: "/image-14.png",
  },
  {
    name: "Hemalatha Rajan",
    title: "Director",
    company: "CIEL HR Group",
    image: "/image-15.png",
  },
  {
    name: "Rajiv Krishnan",
    title: "Exec Director",
    company: "CIEL HR",
    image: "/image-16.png",
  },
];

export const TestimonialsSection = (): JSX.Element => {
  return (
    <section className="w-full py-8">
      <div className="flex gap-6 overflow-x-auto">
        {teamMembers.map((member, index) => (
          <div key={index} className="flex flex-col items-center min-w-[310px]">
            <img
              className="w-[206px] h-[210px] object-cover mb-4"
              alt={member.name}
              src={member.image}
            />
            <Card className="w-[310px] h-48 rounded-[21px] border-[3px] border-white">
              <CardContent className="flex flex-col items-center justify-end h-full pb-6">
                <div className="[font-family:'Poppins',Helvetica] font-bold text-black text-xl tracking-[0] leading-[39px] whitespace-nowrap">
                  {member.name}
                </div>
                <div className="[font-family:'Poppins',Helvetica] font-normal text-black text-xl tracking-[0] leading-[39px] whitespace-nowrap">
                  {member.title}
                </div>
                <div className="[font-family:'Poppins',Helvetica] font-normal text-black text-xl tracking-[0] leading-[39px] whitespace-nowrap">
                  {member.company}
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
};
