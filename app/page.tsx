import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="bg-white">
      <LetterCarousel />
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
