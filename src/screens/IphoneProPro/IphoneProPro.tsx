import React from "react";
import { HeroSection } from "./sections/HeroSection";
import { HeaderSection } from "./sections/HeaderSection";
import { CoreProgramsSection } from "./sections/CoreProgramsSection";
import { WhoIsThisForSection } from "./sections/WhoIsThisForSection";
import { WhyChooseSection } from "./sections/WhyChooseSection";
import { KeyReasonsSection } from "./sections/KeyReasonsSection";
import { ProgramImpactSection } from "./sections/ProgramImpactSection";
import { Level1CurriculumSection } from "./sections/Level1CurriculumSection";
import { Level15CurriculumSection } from "./sections/Level15CurriculumSection";
import { IPTCurriculumSection } from "./sections/IPTCurriculumSection";
import { PricingCardsSection } from "./sections/PricingCardsSection";
import { DiscountOffersSection } from "./sections/DiscountOffersSection";
import { ContactSection } from "./sections/ContactSection";
import { FooterSection } from "./sections/FooterSection";

export const IphoneProPro = (): JSX.Element => {
  return (
    <div className="bg-white overflow-hidden w-full min-w-[390px] relative">
      <HeaderSection />
      <HeroSection />
      <CoreProgramsSection />
      <WhoIsThisForSection />
      <WhyChooseSection />
      <KeyReasonsSection />
      <ProgramImpactSection />
      <Level1CurriculumSection />
      <Level15CurriculumSection />
      <IPTCurriculumSection />
      <PricingCardsSection />
      <DiscountOffersSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
};
