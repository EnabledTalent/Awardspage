import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { CommitmentSection } from '@/components/commitment-section'
import { PathwaysSection } from '@/components/pathways-section'
import { RecognitionSection } from '@/components/recognition-section'
import { SiteFooter } from '@/components/site-footer'

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="page-shell">
      <SiteHeader />
      <HeroSection />
      <PathwaysSection />
      <RecognitionSection />
      <CommitmentSection />
      <SiteFooter />
    </main>
  )
}
