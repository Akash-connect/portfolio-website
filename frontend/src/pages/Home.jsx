import HeroSection from '../components/HeroSection'
import IntroStrip from '../components/IntroStrip'
import FeaturedProjects from '../components/FeaturedProjects'
import SkillsShowcase from '../components/SkillsShowcase'
import CTASection from '../components/CTASection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <IntroStrip />
      <FeaturedProjects />
      <SkillsShowcase />
      <CTASection />
      <Footer />
    </main>
  )
}