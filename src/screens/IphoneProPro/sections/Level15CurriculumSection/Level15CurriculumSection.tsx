import React from "react";
import { Card } from "../../../../components/ui/card";

export const Level15CurriculumSection = (): JSX.Element => {
  const modules = [
    {
      number: 10,
      title: "Legal and Ethical Considerations in HR",
      topics: [
        "Labour Laws",
        "Global HR Compliance: Navigating multinational regulations",
        "DEI Strategies: Beyond compliance, towards true inclusion",
        "Evolution of Workplace Policies in the Post Pandemic Era",
        "Activity: Reviewing and critiquing sample policies",
        "Discussion: HR's role in policy education and enforcement"
      ]
    },
    {
      number: 11,
      title: "HR Tools and Technology",
      topics: [
        "HR Analytics",
        "Using Predictive Analytics for Workforce Planning",
        "Advanced HR Analytics: Predicting Employee Turnover",
        "Discussion: Balancing technology with personal touch in HR"
      ]
    },
    {
      number: 12,
      title: "Learning & Development",
      topics: [
        "Training & Development",
        "Importance of L&D in an Organization",
        "Personalized Learning Paths Using AI",
        "Best Practices for Coaching and Mentoring Programs",
        "Microlearning and Gamification in Training",
        "Discussion: Evaluating training effectiveness using Kirkpatrick's model"
      ]
    },
    {
      number: 13,
      title: "Professional Development for HR Executives",
      topics: [
        "Building a Career in HR",
        "Succession Planning and Leadership Development",
        "Identifying Leadership Opportunities within HR",
        "Key qualities to be an HR Leader",
        "Case Study: Successful HR career journeys and lessons learned",
        "Networking and building relationships in the HR community"
      ]
    },
    {
      number: 14,
      title: "Module 14",
      topics: [
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
      ]
    },
    {
      number: 15,
      title: "Module 15",
      topics: [
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
      ]
    },
    {
      number: 16,
      title: "Module 16",
      topics: [
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
      ]
    },
    {
      number: 17,
      title: "Module 17",
      topics: [
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
      ]
    },
    {
      number: 18,
      title: "Module 18",
      topics: [
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
      ]
    },
    {
      number: 19,
      title: "Assessments",
      topics: [
        "Six Interim Assessments to evaluate student's progress",
        "One Final Assessment after the completion of all the modules for measuring final progress made by the student.",
        "MCQ based assessments with situation based questions to evaluate critical thinking."
      ]
    }
  ];

  return (
    <section className="relative w-full px-5 py-12 bg-[#f0f4f8]">
      <div className="text-center mb-8">
        <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#1d1d1d] text-[22px] tracking-[0] leading-[32px]">
          Helevate Level 1.5
        </h3>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {modules.map((module) => (
          <Card key={module.number} className="bg-[#1a3e6b] border-0 rounded-lg p-4 shadow-md">
            <div className="bg-white text-[#1a3e6b] rounded-md px-3 py-1 text-center mb-3">
              <span className="[font-family:'Poppins',Helvetica] font-bold text-sm">
                Module {module.number}
              </span>
            </div>
            <h4 className="[font-family:'Poppins',Helvetica] font-bold text-white text-xs mb-3 min-h-[32px]">
              {module.title}
            </h4>
            <ul className="space-y-1">
              {module.topics.map((topic, index) => (
                <li key={index} className="[font-family:'Poppins',Helvetica] font-normal text-white text-[9px] leading-[12px]">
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
