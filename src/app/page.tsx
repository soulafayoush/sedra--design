'use client'

import { Preloader } from '@/components/portfolio/preloader'
import { FloatingBackToTop } from '@/components/portfolio/floating-back-to-top'
import { Navbar } from '@/components/portfolio/navbar'
import { HeroSection } from '@/components/portfolio/hero-section'
import { AboutSection } from '@/components/portfolio/about-section'
import { ServicesSection } from '@/components/portfolio/services-section'
import { SkillsSection } from '@/components/portfolio/skills-section'
import { PortfolioSection } from '@/components/portfolio/portfolio-section'
import { ProcessSection } from '@/components/portfolio/process-section'
import { EducationSection } from '@/components/portfolio/education-section'
import { TestimonialsSection } from '@/components/portfolio/testimonials-section'
import { CtaBanner } from '@/components/portfolio/cta-banner'
import { ContactSection } from '@/components/portfolio/contact-section'
import { Footer } from '@/components/portfolio/footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Preloader />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <SkillsSection />
        <PortfolioSection />
        <ProcessSection />
        <EducationSection />
        <TestimonialsSection />
        <CtaBanner />
        <ContactSection />
      </main>
      <Footer />
      <FloatingBackToTop />
    </div>
  )
}
