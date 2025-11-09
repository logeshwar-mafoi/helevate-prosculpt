import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { ScrollArea, ScrollBar } from "../../../../components/ui/scroll-area";

const modulesData = [
  {
    number: 1,
    title: "Module  1",
    items: [
      "Introduction to HRM",
      "The Role of HR in Modern\nWorkplaces",
      "Historical Evolution of HR -From\nClerical Role to Strategic Partner",
    ],
  },
  {
    number: 2,
    title: "Module  2",
    items: [
      "The HR Profession",
      "Emerging HR Roles in the Digital \nEra (HR Tech, Data Analysts)",
    ],
  },
  {
    number: 3,
    title: "Module  3",
    items: [
      "Organizational Structure",
      "Comparative Analysis of \nOrganizational Structures",
      "Role Of HR in Adapting to \nOrganizational Changes",
    ],
  },
  {
    number: 4,
    title: "Module  4",
    items: [
      "The HR Lifecycle - An Introduction",
      "Employee Lifecycle - Hire to Retire",
      "Employee Development and \nRetention",
    ],
  },
  {
    number: 5,
    title: "Module  5",
    items: [
      "The HR Lifecycle Overview",
      "Offer letter, Onboarding \nprocedure, pre-joining connect",
      "Role Of HR in Adapting to \nOrganizational Changes",
    ],
  },
  {
    number: 6,
    title: "Module  6",
    items: [
      "Organizational Culture",
      "Components of a Strong \nOrganizational Culture",
      "Understanding Subcultures\nwithin Organizations",
    ],
  },
  {
    number: 7,
    title: "Module  7",
    items: [
      "Recruitment and Selection",
      "Talent Acquisition",
      "Innovative Recruitment Strategies:\nGamification , AI, and Predictive\nAnalytics",
      "Recruitment Strategies",
      "Role-play: Conducting mock recruitment interviews",
    ],
  },
  {
    number: 8,
    title: "Module  8",
    items: [
      "The Hiring Process",
      "Screening Automation Tools:\nEfficiency vs. Candidate\nExperience",
      "Job boards, social media, \nheadhunters, and campus \nrecruiting",
    ],
  },
  {
    number: 9,
    title: "Module  9",
    items: [
      "Employee Engagement & \nRetention",
      "Measuring Employee \nEngagement: Matrics and Tools",
      "Workshop: Designing a \nRecognition and rewards\n Program",
    ],
  },
  {
    number: 10,
    title: "Module  10",
    items: [
      "Performance Management",
      "Expectation Setting",
      "Continuous Performance Management Systems",
      "Case Study: Implementing 360-degree feedback effectively",
    ],
  },
  {
    number: 11,
    title: "Module  11",
    items: [
      "Compensation and Benefits",
      "Trends in Flexible Benefits:\nCustomization and Wellness",
      "Employee Benefits",
      "HRA, PF, ESI, Insurance",
    ],
  },
  {
    number: 12,
    title: "Module  12",
    items: [
      "Communication & Decision \nMaking",
      "Effective Communciation & \nBranding",
      "Internal branding",
      "Case Study: Successful internal branding campaigns",
    ],
  },
  {
    number: 13,
    title: "Module  13",
    items: [
      "Legal and Ethical Considerations \nin HR",
      "Labour Laws",
      "Global HR Compliance:\nNavigating multinational Reguations",
      "DEI Strategies: Beyond compliance, towards true inclusion",
    ],
  },
  {
    number: 14,
    title: "Module  14",
    items: [
      "HR Policies",
      "Evolution of Workplace Policies in\nthe Post-Pandemic Era",
      "Activity: Reviewing and critiquing sample policies",
      "Discussion: HR's role in policy education and enforcement",
    ],
  },
  {
    number: 15,
    title: "Module  15",
    items: [
      "HR Tools and Technology",
      "Discussion:Balancing Technology\nwith personal touch in HR",
      "HR Analytics",
      "Using Predictive Analytics for Workforce Planning",
      "Advanced HR Analytics:\nPredicting Employee Turnover",
    ],
  },
  {
    number: 16,
    title: "Module  16",
    items: [
      "Learning & Development",
      "Importance of L&D in an \nOrganization",
      "Personalized Learning Paths\nUsing AI",
      "Best Practices for Coaching and\nMentoring Programs",
    ],
  },
  {
    number: 17,
    title: "Module  17",
    items: [
      "Training & Development",
      "Micro learning and Gamification \nin Training",
      "Discussion: Evaluating training \neffectiveness using Kirkpatrick's\nmodel",
      "Succession Planning and Leadership Development",
    ],
  },
  {
    number: 18,
    title: "Module  18",
    items: [
      "Professional Development for\nHR Executives",
      "Identifying Leadership \nOpportunities within HR",
      "Key qualities to be an HR Leader",
    ],
  },
  {
    number: 19,
    title: "Module  19",
    items: [
      "Building a Career in HR",
      "Case Study: Successful HR career\njourneys and lessons learned",
      "Networking and building relationships in the HR community",
    ],
  },
  {
    number: null,
    title: "Assessments",
    items: [
      "Six Interim Assessments to \nevaluate student's progess",
      "One Final Assessment after the Completion of all the modules\nfor measuring final progress\nmade by the student.",
      "MCQ based assessments with situation based questions to evaluate\ncritical thinking.",
    ],
  },
];

export const FeaturesSection = (): JSX.Element => {
  return (
    <section className="w-full py-8">
      <ScrollArea className="w-full">
        <div className="flex gap-3 px-[46px]">
          {modulesData.map((module, index) => (
            <Card
              key={index}
              className="flex-shrink-0 w-[304px] border-none shadow-none bg-transparent"
            >
              <CardContent className="p-0">
                <div className="relative">
                  <div className="bg-[#063b7b] rounded-[17px] h-[85px] flex items-center justify-center mb-8">
                    <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-[37px] text-center tracking-[0] leading-normal">
                      {module.title}
                    </h3>
                  </div>

                  <div className="relative rounded-[31px] border border-solid border-[#a8a8a8] px-7 py-6 min-h-[203px]">
                    <div className="space-y-4">
                      {module.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex gap-3.5">
                          <div className="w-[5px] h-[5px] bg-[#ffb93d] rounded-[2.5px] mt-2 flex-shrink-0" />
                          <p className="[font-family:'Poppins',Helvetica] font-normal text-[#092445] text-[15px] tracking-[0] leading-[22px] whitespace-pre-line">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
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
