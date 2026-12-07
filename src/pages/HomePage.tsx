import { HeroSection } from '../components/dennis/HeroSection'
import { HomeIntro } from '../components/dennis/HomeIntro'
import { RecentWork } from '../components/dennis/RecentWork'
import { SiteFooter } from '../components/dennis/SiteFooter'

interface HomePageProps {
  onNavigate: (path: string, label?: string) => void
  scrollVelocityRef: React.MutableRefObject<number>
  introReady: boolean
  reducedMotion: boolean
}

export function HomePage({
  onNavigate,
  scrollVelocityRef,
  introReady,
  reducedMotion,
}: HomePageProps) {
  return (
    <>
      <HeroSection
        onNavigate={onNavigate}
        scrollVelocityRef={scrollVelocityRef}
        introReady={introReady}
        reducedMotion={reducedMotion}
      />
      <HomeIntro onNavigate={onNavigate} reducedMotion={reducedMotion} />
      <RecentWork onNavigate={onNavigate} reducedMotion={reducedMotion} />
      <SiteFooter onNavigate={onNavigate} reducedMotion={reducedMotion} />
    </>
  )
}
