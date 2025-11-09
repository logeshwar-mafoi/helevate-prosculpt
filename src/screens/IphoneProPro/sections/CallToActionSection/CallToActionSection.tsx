import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../../../components/ui/carousel";

const modulesData = [
  {
    number: 1,
    items: [
      "Employee Satisfaction Surveys (ESS)",
      "GPTW",
      "Gallup Q12 Employee Engagement Survey",
    ],
  },
  {
    number: 2,
    items: [
      "Modern HRIS & ATS Platforms",
      "HR Analytics Dashboards & Metrics",
      "AI - Driven HR Tech Tools & Automation",
    ],
  },
  {
    number: 3,
    items: [
      "Prevention of Sexual Harassment (POSH) Policy",
      "Diversity, Equity & Inclusion (DEI) Policy Drafting",
      "Legal and Cultural Considerations in Policy Design",
    ],
  },
  {
    number: 4,
    items: [
      "Learning Management Systems (LMS)",
      "Content Creation & Curation Tools",
      "Learning Experience Platforms (LXP)",
    ],
  },
  {
    number: 5,
    items: [
      "Strategic HR Leadership",
      "Communication & influencing Skills",
      "Career Development Planning for HR Professionals",
    ],
  },
];

export const CallToActionSection = (): JSX.Element => {
  return (
    <section className="w-full py-8 px-6">
      <Carousel className="w-full">
        <CarouselContent className="-ml-4">
          {modulesData.map((module) => (
            <CarouselItem
              key={module.number}
              className="pl-4 basis-[85%] sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
            >
              <Card className="border-none shadow-none bg-transparent">
                <CardContent className="p-0 flex flex-col gap-3">
                  <div className="rounded-[17px] border border-solid border-white rotate-[0.60deg] shadow-[inset_0px_4px_4px_#1c2e43] bg-[linear-gradient(90deg,rgba(27,69,91,1)_0%,rgba(49,125,166,1)_43%,rgba(19,48,64,1)_100%)] px-6 py-4 flex items-center justify-center">
                    <h3 className="text-white text-[37px] [font-family:'Poppins',Helvetica] font-bold text-center tracking-[0] leading-[normal]">
                      Module&nbsp;&nbsp;{module.number}
                    </h3>
                  </div>

                  <div className="rounded-[31px] border border-solid border-[#4c5052] bg-white px-6 py-5">
                    <ul className="space-y-3">
                      {module.items.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-[#ffb93d] rounded flex-shrink-0 mt-1.5" />
                          <span className="[font-family:'Poppins',Helvetica] font-normal text-[#092445] text-[15px] tracking-[0] leading-[normal]">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
    </section>
  );
};
