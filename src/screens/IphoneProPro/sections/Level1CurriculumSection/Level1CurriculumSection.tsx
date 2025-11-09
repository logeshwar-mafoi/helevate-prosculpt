import React from "react";
import { Card } from "../../../../components/ui/card";

export const Level1CurriculumSection = (): JSX.Element => {
  const modules = [
    {
      number: 1,
      title: "The HR Profession",
      topics: [
        "Introduction to HRM",
        "The Role of HR in Modern Workplaces",
        "Historical Evolution of HR From Clerical Role to Strategic Partner",
        "Emerging HR Roles in the Digital Era (HR Tech, Data Analysts)"
      ]
    },
    {
      number: 2,
      title: "Organizational Structure",
      topics: [
        "Organizational Culture",
        "Comparative Analysis of Organizational Structures",
        "Components of a Strong Organizational Culture",
        "Understanding Subcultures within Organizations",
        "Role of HR in Adapting to Organizational Changes"
      ]
    },
    {
      number: 3,
      title: "Recruitment and Selection",
      topics: [
        "The Hiring Process",
        "Talent Acquisition",
        "Job Description using AI",
        "Job Portals Training",
        "Recruitment Strategies",
        "Job boards, social media, headhunters, and campus recruiting",
        "Innovative Recruitment Strategies: Gamification, AI, and Predictive Analytics",
        "Screening Automation Tools: Efficiency vs. Candidate Experience"
      ]
    },
    {
      number: 4,
      title: "The HR Lifecycle An introduction",
      topics: [
        "The HR Lifecycle Overview",
        "Employee Lifecycle Hire to Retire",
        "Manpower Requisition",
        "Interview Evaluation",
        "Background Verification",
        "Offer & Appointment",
        "Offer letter, Onboarding procedure, pre joining connect",
        "Joining formalities and Documentation",
        "Induction"
      ]
    },
    {
      number: 5,
      title: "Performance Management",
      topics: [
        "Communication & Decision Making",
        "Expectation Setting",
        "Training Calendar",
        "Probation Review and Confirmation Process",
        "Performance Appraisal Form",
        "Continuous Performance Management Systems",
        "Case Study: Implementing 360-degree feedback effectively"
      ]
    },
    {
      number: 6,
      title: "Compensation and Benefits",
      topics: [
        "Employee Benefits",
        "HRA, PF, ESI, Insurance",
        "Trends in Flexible Benefits: Customization and Wellness"
      ]
    },
    {
      number: 7,
      title: "Employee Engagement & Retention",
      topics: [
        "Measuring Employee Engagement: Metrics and Tools",
        "Workshop: Designing a recognition and rewards program",
        "Employee Development and Retention"
      ]
    },
    {
      number: 8,
      title: "HRMS Applications",
      topics: [
        "Business Hours Policy, Time Sheet and Attendance",
        "Grades, Levels and Designations",
        "Leave Policy & Leave Management",
        "Employee File Management",
        "Employee Separation"
      ]
    },
    {
      number: 9,
      title: "How to crack HR Interview",
      topics: [
        "Role play: Conducting mock recruitment interviews",
        "Effective Communication & Branding",
        "Internal branding",
        "Case Study: Successful internal branding campaigns"
      ]
    }
  ];

  return (
    <section className="relative w-full px-5 py-12 bg-white">
      <div className="text-center mb-8">
        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a3e6b] text-[28px] tracking-[0] leading-[38px] mb-4">
          Unlock Your Full Potential With<br />
          Ma Foi's ® HR Elevation Program
        </h2>
        <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#1d1d1d] text-[22px] tracking-[0] leading-[32px]">
          Helevate Level 1
        </h3>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {modules.map((module) => (
          <Card key={module.number} className="bg-[#ffd966] border-0 rounded-lg p-4 shadow-md">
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
    </section>
  );
};
