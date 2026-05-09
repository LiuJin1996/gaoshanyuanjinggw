import { HeroSection } from '@/components/hero-section'
import { CasesSection } from '@/components/cases-section'
import { ServicesSection } from '@/components/services-section'
import { AboutSection } from '@/components/about-section'
import { NewsSection } from '@/components/news-section'
import { ContactSection } from '@/components/contact-section'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CasesSection />
      <ServicesSection />
      <AboutSection />
      <NewsSection />
      <ContactSection />
    </>
  )
}
