import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { ScrollArea, ScrollBar } from "../../../../components/ui/scroll-area";

const modulesData = [
  {
    number: 1,
    topics: [
      "Manpower Requisition",
      "Job Description using AI",
      "Job Portals Training",
    ],
  },
  {
    number: 2,
    topics: ["Interview Evaluation", "Psychometric Assessment"],
  },
  {
    number: 3,
    topics: ["Background Verification", "Offer & Appointment"],
  },
  {
    number: 4,
    topics: [
      "Joining Formalities and Documentation",
      "Induction",
      "Employee File Management",
    ],
  },
  {
    number: 5,
    topics: [
      "HRMS Applications",
      "Designing Organization structure",
      "Grades, Levels and Designations",
    ],
  },
  {
    number: 6,
    topics: [
      "Probation Review and Confirmation Process",
      "Performance Appraisal Form",
    ],
  },
  {
    number: 7,
    topics: ["Training Calendar", "Employee Separation"],
  },
  {
    number: 8,
    topics: [
      "Business Hours Policy, Time Sheet and Attendance",
      "Leave Policy & Leave Management",
    ],
  },
  {
    number: 9,
    topics: ["How To Crack HR Interview"],
  },
];

export const PricingSection = (): JSX.Element => {
  return (
    <section className="w-full py-8">
      <ScrollArea className="w-full">
        <div className="flex gap-6 px-4">
          {modulesData.map((module) => (
            <Card
              key={module.number}
              className="flex-shrink-0 w-[304px] border-none shadow-none bg-transparent"
            >
              <div className="w-full h-[85px] rounded-[17px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(255,185,61,1)_100%,rgba(251,242,118,1)_0%)] flex items-center justify-center relative">
                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#092445] text-4xl text-center tracking-[0] leading-[normal]">
                  Module {module.number}
                </h3>
                <img
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-[9px]"
                  alt="Path"
                  src="/path-274.svg"
                />
              </div>
              <CardContent className="mt-6 p-0">
                <div className="w-full rounded-[31px] border border-solid border-[#a8a8a8] px-6 py-6">
                  <ul className="space-y-4">
                    {module.topics.map((topic, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="w-[5px] h-[5px] bg-[#ffb93d] rounded-[2.5px] mt-2 flex-shrink-0" />
                        <span className="[font-family:'Poppins',Helvetica] font-normal text-[#092445] text-[15px] tracking-[0] leading-[normal]">
                          {topic}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
};
