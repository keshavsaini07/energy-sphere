import type { Metadata } from "next";
import { HeroSection } from "@/features/home/components/HeroSection";
import { JourneyOfABarrel } from "@/features/home/components/JourneyOfABarrel";
import { IndustryInNumbers } from "@/features/home/components/IndustryInNumbers";
import { SegmentShowcase } from "@/features/home/components/SegmentShowcase";
import { EquipmentShowcase } from "@/features/home/components/EquipmentShowcase";
import { BeforeAfterDigital } from "@/features/home/components/BeforeAfterDigital";
import { DashboardPreview } from "@/features/home/components/DashboardPreview";
import { KnowledgeQuiz } from "@/features/home/components/KnowledgeQuiz";
import { AboutPoc } from "@/features/home/components/AboutPoc";
import { ImpactTeaser } from "@/features/home/ImpactTeaser";

export const metadata: Metadata = {
  title: "EnergySphere | Oil & Gas Value Chain Explorer",
  description: "Explore the oil and gas value chain, equipment, safety, people, and business impact.",
};

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <JourneyOfABarrel />
      <IndustryInNumbers />
      <SegmentShowcase />
      <EquipmentShowcase />
      <BeforeAfterDigital />
      <DashboardPreview />
      <ImpactTeaser />
      <KnowledgeQuiz />
      <AboutPoc />
    </main>
  );
}
