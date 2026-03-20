import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useLocale } from '../i18n'
import heroBg from '../assets/hero-bg.svg'
import TownshipSearch from './dashboard-components/TownshipSearch'

export default function Hero() {
  const { t } = useLocale()
  const contentRef = useRef(null)
  const finderRef = useRef(null)
  const aboutRef = useRef(null)
  const MotionDiv = motion.div
  const MotionSpan = motion.span

  useEffect(() => {
    const onScroll = () => {
      const sc = window.scrollY
      if (!contentRef.current) return

      // Content moves slightly while the background stays fixed.
      const translate = Math.min(sc, 420)
      contentRef.current.style.transform = `translateY(${Math.max(0, 220 - translate)}px)`
      contentRef.current.style.opacity = `${1 - Math.min(sc / 650, 0.65)}`
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div>
      <section className="relative h-screen overflow-hidden">
        {/* Fixed parallax background */}
        <div
          className="fixed inset-0 -z-20 bg-center bg-cover filter brightness-60"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 -z-10 bg-charcoal/40 backdrop-blur-sm" />

        <MotionDiv
          ref={contentRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="relative max-w-4xl mx-auto mt-40 px-6 py-24"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-offwhite/5 border border-offwhite/10">
            <span className="w-2 h-2 rounded-full bg-subtlered animate-pulse" />
            <span className="text-sm text-offwhite/85">RetroHelp</span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-offwhite mt-5 tracking-tight">
            RetroHelp
          </h1>
          <p className="text-lg text-offwhite/90 mt-4 max-w-2xl">{t.heroSubtitle}</p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              onClick={() => scrollTo(finderRef)}
              className="px-7 py-3 bg-subtlered text-offwhite rounded-xl shadow-lg shadow-subtlered/20 hover:brightness-110 transition"
            >
              {t.findArtCenters}
            </button>
            <button
              onClick={() => scrollTo(aboutRef)}
              className="px-7 py-3 border border-offwhite/20 text-offwhite rounded-xl bg-offwhite/5 hover:bg-offwhite/10 transition"
            >
              {t.learnMore}
            </button>
          </div>
        </MotionDiv>
      </section>

      {/* Privacy-first Finder preview (search-only, no navigation request) */}
      <section ref={finderRef} className="relative -mt-10 z-10">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="bg-white/5 backdrop-blur-sm border border-offwhite/10 rounded-2xl p-5 sm:p-8">
            <h2 className="text-2xl font-semibold text-offwhite mb-6">
              {t.findArtCenters}
            </h2>
            <TownshipSearch allowRequest={false} />
          </div>
        </div>
      </section>

      {/* About / Mission */}
      <section ref={aboutRef} className="bg-charcoal">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/5 rounded-2xl border border-offwhite/10 p-6"
            >
              <h3 className="text-xl font-semibold text-offwhite mb-3">{t.mission}</h3>
              <p className="text-offwhite/80 leading-relaxed">{t.missionText}</p>

              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-offwhite/5 border border-offwhite/10 p-4">
                  <div className="text-sm text-offwhite/90 font-medium">Privacy-first</div>
                  <div className="text-sm text-offwhite/70 mt-1">
                    Search by Township/Area only.
                  </div>
                </div>
                <div className="rounded-xl bg-offwhite/5 border border-offwhite/10 p-4">
                  <div className="text-sm text-offwhite/90 font-medium">Two-step flow</div>
                  <div className="text-sm text-offwhite/70 mt-1">
                    Pending → Received → Given.
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden border border-offwhite/10"
            >
              <div className="bg-gradient-to-br from-subtlered/20 via-offwhite/5 to-charcoal p-6">
                <div className="text-offwhite font-semibold text-lg">Joyful, modern UI</div>
                <div className="text-offwhite/80 mt-2 leading-relaxed text-sm">
                  Animated cards and accessible localization help patients and clinic staff move fast.
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {['✓', '↯', '♥'].map((x, i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-2xl bg-white/5 border border-offwhite/10 flex items-center justify-center text-offwhite/90 text-2xl"
                    >
                      <MotionSpan
                        initial={{ scale: 0.9 }}
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        {x}
                      </MotionSpan>
                    </div>
                  ))}
                </div>
              </div>
              <div className="h-2 bg-subtlered/40" />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

