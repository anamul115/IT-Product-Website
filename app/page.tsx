import { HeroSection } from '@/components/home/HeroSection'
import { TrustBadges } from '@/components/home/TrustBadges'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { PreOwnedSection } from '@/components/home/PreOwnedSection'
import { ServiceSection } from '@/components/home/ServiceSection'
import { CustomPcCTA } from '@/components/home/CustomPcCTA'
import { SoftwareSolutionCTA } from '@/components/home/SoftwareSolutionCTA'
import { CctvNetworkingCTA } from '@/components/home/CctvNetworkingCTA'
import { Testimonials } from '@/components/home/Testimonials'
import { FAQSection } from '@/components/home/FAQSection'
import { BlogPreview } from '@/components/home/BlogPreview'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadges />
      <FeaturedProducts />
      <PreOwnedSection />
      <ServiceSection />
      <CustomPcCTA />
      <SoftwareSolutionCTA />
      <CctvNetworkingCTA />
      <Testimonials />
      <FAQSection />
      <BlogPreview />
    </>
  )
}
