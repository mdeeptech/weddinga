import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const strip1Text = '✦ SHUBHO BIBAHO ✦ RIYA DEY ✦ Abhijeet  ✦ BENGALI WEDDING ✦ KOLKATA TRADITION ✦ '
const strip2Text = '◆ আমন্ত্রণ ◆ SAPATGRAM ◆ DHUBRI ◆ ASSAM ◆ FOREVER BEGINS HERE ◆ '

export default function MarqueeStrip() {
  const strip1Ref = useRef(null)
  const strip2Ref = useRef(null)
  const tl1Ref = useRef(null)
  const tl2Ref = useRef(null)

  useEffect(() => {
    if (!strip1Ref.current || !strip2Ref.current) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const isMobile = window.innerWidth < 768
    const speed1 = isMobile ? 15 : 25
    const speed2 = isMobile ? 12 : 20

    gsap.set([strip1Ref.current, strip2Ref.current], { willChange: 'transform' })

    tl1Ref.current = gsap.to(strip1Ref.current, {
      xPercent: -50,
      duration: speed1,
      ease: 'none',
      repeat: -1,
    })

    tl2Ref.current = gsap.to(strip2Ref.current, {
      xPercent: 50,
      duration: speed2,
      ease: 'none',
      repeat: -1,
    })

    return () => {
      tl1Ref.current?.kill()
      tl2Ref.current?.kill()
    }
  }, [])

  const handleMouseEnter = () => {
    tl1Ref.current?.pause()
    tl2Ref.current?.pause()
  }

  const handleMouseLeave = () => {
    tl1Ref.current?.resume()
    tl2Ref.current?.resume()
  }

  return (
    <div
      id="marquee-strip"
      data-scroll-section
      className="relative z-10"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Strip 1 */}
      <div className="bg-turmeric py-3 md:py-4 overflow-hidden">
        <div ref={strip1Ref} className="marquee-track">
          <span className="text-sindoor text-xs md:text-sm font-playfair tracking-[0.3em] uppercase whitespace-nowrap px-4">
            {strip1Text.repeat(6)}
          </span>
          <span className="text-sindoor text-xs md:text-sm font-playfair tracking-[0.3em] uppercase whitespace-nowrap px-4">
            {strip1Text.repeat(6)}
          </span>
        </div>
      </div>

      {/* Strip 2 */}
      <div className="bg-sindoor py-3 md:py-4 overflow-hidden">
        <div ref={strip2Ref} className="marquee-track" style={{ transform: 'translateX(-50%)' }}>
          <span className="text-turmeric text-xs md:text-sm font-playfair tracking-[0.3em] uppercase whitespace-nowrap px-4">
            {strip2Text.repeat(6)}
          </span>
          <span className="text-turmeric text-xs md:text-sm font-playfair tracking-[0.3em] uppercase whitespace-nowrap px-4">
            {strip2Text.repeat(6)}
          </span>
        </div>
      </div>
    </div>
  )
}
