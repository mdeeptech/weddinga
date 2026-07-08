import { useState, useEffect, lazy, Suspense, createContext } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useLocomotiveScroll from './hooks/useLocomotiveScroll'
import Preloader from './components/Preloader'
import Hero from './components/Hero'
import IntroVideo from './components/IntroVideo'
import MarqueeStrip from './components/MarqueeStrip'
import Invitation from './components/Invitation'
import CoupleStory from './components/CoupleStory'
import LoveStory from './components/LoveStory'
import ImageDivider from './components/ImageDivider'
import Countdown from './components/Countdown'
import CeremoniesTimeline from './components/CeremoniesTimeline'
import Gallery from './components/Gallery'
import VenueCard from './components/VenueCard'
import RSVP from './components/RSVP'
import Footer from './components/Footer'

const MoodBoard = lazy(() => import('./components/MoodBoard'))

export const ScrollContext = createContext(null)

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const { scrollRef, locoRef, isReady } = useLocomotiveScroll()

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isLoading && locoRef.current) {
      const timer = setTimeout(() => {
        locoRef.current.update()
        ScrollTrigger.refresh()
      }, 600)
      return () => clearTimeout(timer)
    }
  }, [isLoading, locoRef])


  const scrollContainer = isReady && locoRef.current ? scrollRef.current : null

  return (
    <>
      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Preloader */}
      <AnimatePresence mode="wait">
        {isLoading && <Preloader key="preloader" />}
      </AnimatePresence>

      {/* Main scroll container */}
      <ScrollContext.Provider value={scrollRef}>
        <div data-scroll-container ref={scrollRef}>
          {/* 1. Hero — Full-screen cinematic intro */}
          <Hero scrollContainer={scrollContainer} />

          {/* Intro Video */}
          <IntroVideo scrollContainer={scrollContainer} />
          {/* 2. Marquee — Festive scrolling text */}
          <MarqueeStrip />

          {/* Invitation — Formal invitation card */}
          <Invitation />

          {/* 3. Couple Story — Bride & Groom portraits with 3D flip */}
          <CoupleStory scrollContainer={scrollContainer} />

          {/* Divider — Romantic quote with parallax image */}
          <ImageDivider
            scrollContainer={scrollContainer}
            image="/images/decor.png"
            quote="In every love story, there is a moment when two souls recognize each other — not as strangers, but as home."
            quoteBengali="প্রতিটি ভালোবাসার গল্পে একটি মুহূর্ত আসে যখন দুটি আত্মা একে অপরকে চেনে"
          />

          {/* 4. Love Story — Storytelling timeline with images */}
          <LoveStory scrollContainer={scrollContainer} />

          {/* 5. Countdown — Save the date with starfield */}
          <Countdown scrollContainer={scrollContainer} />

          {/* 6. Ceremonies Timeline — Sacred rituals */}
          <CeremoniesTimeline scrollContainer={scrollContainer} />

          {/* Divider — Ceremony quote */}
          <ImageDivider
            scrollContainer={scrollContainer}
            image="/images/ritual.png"
            quote="Seven steps together, seven promises whispered in the glow of the sacred fire."
            quoteBengali="সাত পাকে বাঁধা, সাতটি প্রতিশ্রুতি পবিত্র অগ্নির আলোয়"
            height="h-[40vh] md:h-[50vh]"
          />

          {/* 7. Gallery — Photo moments */}
          <Gallery scrollContainer={scrollContainer} />

          {/* 8. Venue — Location with illustrated map */}
          <VenueCard />

          {/* 9. Mood Board — Bengali art motifs */}
          <Suspense
            fallback={
              <div className="bg-ivory min-h-[50vh] flex items-center justify-center" data-scroll-section>
                <div className="font-cormorant text-night/40 tracking-widest text-sm uppercase">
                  Loading...
                </div>
              </div>
            }
          >
            <MoodBoard scrollContainer={scrollContainer} />
          </Suspense>

          {/* 10. RSVP — Call to action */}
          <RSVP scrollContainer={scrollContainer} />

          {/* 11. Footer */}
          <Footer />
        </div>
      </ScrollContext.Provider>
    </>
  )
}
