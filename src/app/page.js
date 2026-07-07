import HomeHero from '@/components/HomeHero'
import ServicesPreview from '@/components/ServicesPreview'
import WhyChooseUs from '@/components/WhyChooseUs'
import PortfolioPreview from '@/components/PortfolioPreview'
import TestimonialsPreview from '@/components/TestimonialsPreview'
import FinalCTA from '@/components/FinalCTA'

export default function Home() {
  return (
    <>
      <HomeHero />
      <ServicesPreview />
      <WhyChooseUs />
      <PortfolioPreview />
      <TestimonialsPreview />
      <FinalCTA />
    </>
  )
}
