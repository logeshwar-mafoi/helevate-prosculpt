import React from "react";
import { Card } from "../../../../components/ui/card";

export const IPTCurriculumSection = (): JSX.Element => {
  const modules = [
    {
      number: 1,
      title: "IPT HR",
      topics: [
        "Modern HRIS & ATS Platforms",
        "HR Analytics Dashboards & Metrics",
        "Learning Management Systems (LMS)",
        "Content Creation & Curation Tools",
        "Strategic HR Leadership",
        "Communication & Influencing Skills",
        "Gallup Q12 Employee Engagement Survey",
        "AI driven HR Tech Tools & Automation"
      ]
    },
    {
      number: 2,
      title: "Module 2",
      topics: [
        "Prevention of Sexual Harassment (POSH) Policy",
        "Diversity, Equity & Inclusion (DEI) Policy Drafting",
        "Employee Satisfaction Surveys (ESS)",
        "GPTW",
        "Legal and Cultural Considerations in Policy Design"
      ]
    },
    {
      number: 3,
      title: "Module 3",
      topics: [
        "Learning Experience Platforms (LXP)",
        "Career Development Planning for HR Professionals"
      ]
    },
    {
      number: 4,
      title: "Module 4",
      topics: [
        "Lorem Ipsum is simply dummy text"
      ]
    },
    {
      number: 5,
      title: "Module 5",
      topics: [
        "Lorem Ipsum is simply dummy text"
      ]
    }
  ];

  return (
    <section className="relative w-full px-5 py-12 bg-white">
      <div className="text-center mb-8">
        <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#1d1d1d] text-[22px] tracking-[0] leading-[32px]">
          IPT HR (In Person Training)
        </h3>
        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-sm mt-2">
          (30 hours of Industry Paper Training)
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {modules.slice(0, 3).map((module) => (
          <Card key={module.number} className="bg-[#e8f4f8] border-2 border-[#1a3e6b] rounded-lg p-4 shadow-md">
            <div className="bg-[#1a3e6b] text-white rounded-md px-3 py-1 text-center mb-3">
              <span className="[font-family:'Poppins',Helvetica] font-bold text-sm">
                Module {module.number}
              </span>
            </div>
            <h4 className="[font-family:'Poppins',Helvetica] font-bold text-[#131313] text-xs mb-3 min-h-[32px]">
              {module.title}
            </h4>
            <ul className="space-y-1">
              {module.topics.map((topic, index) => (
                <li key={index} className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-[9px] leading-[12px]">
                  • {topic}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4">
        {modules.slice(3).map((module) => (
          <Card key={module.number} className="bg-[#e8f4f8] border-2 border-[#1a3e6b] rounded-lg p-4 shadow-md">
            <div className="bg-[#1a3e6b] text-white rounded-md px-3 py-1 text-center mb-3">
              <span className="[font-family:'Poppins',Helvetica] font-bold text-sm">
                Module {module.number}
              </span>
            </div>
            <h4 className="[font-family:'Poppins',Helvetica] font-bold text-[#131313] text-xs mb-3">
              {module.title}
            </h4>
            <ul className="space-y-1">
              {module.topics.map((topic, index) => (
                <li key={index} className="[font-family:'Poppins',Helvetica] font-normal text-[#131313] text-[9px] leading-[12px]">
                  • {topic}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
};
