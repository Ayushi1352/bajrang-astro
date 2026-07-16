import HeroSection from "@/components/home/HeroSection";
import ZodiacExperience from "@/components/home/ZodiacExperience";
import FreeTools from "@/components/home/FreeTools";
import LifeProblems from "@/components/home/LifeProblems";
import TrustSection from "@/components/home/TrustSection";
import AstrologersSection from "@/components/home/AstrologersSection";
import TransformationStories from "@/components/home/TransformationStories";
import BookingSection from "@/components/home/BookingSection";
import KnowledgeHub from "@/components/home/KnowledgeHub";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <ZodiacExperience />
      <FreeTools />
      <LifeProblems />
      <TrustSection />
      <AstrologersSection />
      <TransformationStories />
      <BookingSection />
      <KnowledgeHub />
    </div>
  );
}
