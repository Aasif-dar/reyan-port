import { HeroSection } from '@/components/HeroSection'
import { AboutSection } from '@/components/AboutSection'
import { ServicesSection } from '@/components/ServicesSection'
import { WorksSection } from '@/components/WorksSection'
import { ContactSection } from '@/components/ContactSection'
import { Footer } from '@/components/Footer'

export default function Page() {
  return (
    <main className="bg-background text-foreground overflow-hidden">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WorksSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
