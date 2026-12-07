import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { siteProfile } from '../../data/siteData'
import { MagneticButton } from './MagneticButton'

gsap.registerPlugin(ScrollTrigger)

interface HomeIntroProps {
  onNavigate: (path: string, label?: string) => void
  reducedMotion: boolean
}

export function HomeIntro({ onNavigate, reducedMotion }: HomeIntroProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const words = siteProfile.introHeadline.split(' ')

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.intro-word-inner', {
        yPercent: 115,
        duration: 0.75,
        stagger: 0.025,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      className="relative bg-white text-[var(--color-dark)] pt-24 pb-24 sm:pt-36 sm:pb-32"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column (~60%) */}
        <div className="lg:col-span-7">
          <h4 className="text-2xl sm:text-3xl lg:text-[36px] font-normal leading-[1.42] tracking-[-0.015em]">
            {words.map((word, idx) => (
              <span key={idx} className="line-mask mr-[0.28em]">
                <span className="intro-word-inner inline-block">{word}</span>
              </span>
            ))}
          </h4>
        </div>

        {/* Right Column (~30%) + Overlapping Dark Magnetic Circle */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-12 lg:pl-8">
          <p className="text-[15px] sm:text-base text-[var(--color-dark)]/80 leading-[1.65] max-w-[260px]">
            {siteProfile.introBody}
          </p>

          <div className="self-end lg:self-start lg:-mb-24 relative z-10">
            <MagneticButton
              onClick={() => onNavigate('/about', 'About')}
              strength={0.4}
              className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[var(--color-dark)] text-white flex items-center justify-center text-[15px] font-normal shadow-xl"
            >
              <span>About me</span>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  )
}
