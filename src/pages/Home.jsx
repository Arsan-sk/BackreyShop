import HeroStory from '../components/HeroStory'
import FeaturedCreations from '../components/FeaturedCreations'
import CategoryShowcase from '../components/CategoryShowcase'
import BakerStory from '../components/BakerStory'
import ReviewSection from '../components/ReviewSection'
import ClassPreview from '../components/ClassPreview'
import FinalCTA from '../components/FinalCTA'
import FAQ from '../components/FAQ'

export default function Home() {
  return (
    <main>
      <HeroStory />
      <FeaturedCreations />
      <CategoryShowcase />
      <BakerStory />
      <ReviewSection />
      <ClassPreview />
      <FinalCTA />
      <FAQ />
    </main>
  )
}
