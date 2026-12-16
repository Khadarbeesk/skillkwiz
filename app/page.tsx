
"use client";

import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Carousel starts at the top; fixed navbar overlays it */}
      <section className="relative w-full">
        <LetterCarousel />
      </section>

      {/* Remaining homepage sections */}
      <div className="relative z-0 bg-white">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>

    </main>
  );
}
