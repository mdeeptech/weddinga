import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function CoupleCard({ name, poeticText, image, role, delay, scrollContainer }) {
  const [flipped, setFlipped] = useState(false)
  const ref = useRef(null)
  const imgRef = useRef(null)
  const isInView = useInView(ref, { amount: 0.4, once: true })
  const isMobile = typeof window !== 'undefined' && 'ontouchstart' in window

  useEffect(() => {
    if (isInView && !isMobile) {
      const timer = setTimeout(() => setFlipped(true), delay)
      return () => clearTimeout(timer)
    }
  }, [isInView, isMobile, delay])

  useEffect(() => {
    if (!imgRef.current || !ref.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            scroller: scrollContainer || undefined,
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, ref)

    return () => ctx.revert()
  }, [scrollContainer])

  const handleClick = () => {
    if (isMobile) setFlipped(!flipped)
  }

  return (
    <motion.div
      ref={ref}
      className="w-full max-w-sm mx-auto"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: delay / 1000 }}
    >
      <div
        className="cursor-pointer"
        style={{ perspective: '1200px' }}
        onClick={handleClick}
      >
        <motion.div
          className="relative preserve-3d w-full min-h-[460px] md:min-h-[520px]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Front face — Portrait */}
          <div className="absolute inset-0 backface-hidden overflow-hidden rounded-sm shadow-2xl">
            <img
              ref={imgRef}
              src={image}
              alt={name}
              className="absolute left-0 w-full h-[120%] top-[-10%] object-cover will-change-transform"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-transparent" />
            {/* Name overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="font-cormorant text-turmeric/70 tracking-[0.3em] text-xs uppercase mb-2">
                {role}
              </p>
              <h2 className="font-playfair text-4xl md:text-5xl text-shankha">{name}</h2>
              <div className="w-12 h-px bg-turmeric/50 mt-3" />
            </div>
            {/* Corner ornaments */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-turmeric/40" />
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-turmeric/40" />
          </div>

          {/* Back face — Poetic text */}
          <div
            className="absolute inset-0 backface-hidden bg-shankha rounded-sm shadow-2xl p-10 flex flex-col items-center justify-center"
            style={{ transform: 'rotateY(180deg)' }}
          >
            {/* Top decorative border */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-sindoor via-turmeric to-sindoor" />

            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="mb-8">
              <path d="M20 2 L23 15 L36 18 L23 21 L20 34 L17 21 L4 18 L17 15Z" stroke="#D4A017" strokeWidth="1" />
              <circle cx="20" cy="18" r="3" fill="#D4A017" opacity="0.3" />
            </svg>

            <p className="font-garamond italic text-night text-lg md:text-xl leading-relaxed text-center max-w-xs">
              &ldquo;{poeticText}&rdquo;
            </p>

            <div className="flex items-center gap-3 mt-8">
              <div className="w-10 h-px bg-sindoor/40" />
              <div className="w-2 h-2 rounded-full bg-sindoor" />
              <div className="w-10 h-px bg-sindoor/40" />
            </div>

            <p className="font-playfair text-sindoor text-xl mt-6">{name}</p>

            {isMobile && (
              <p className="font-garamond text-night/30 text-xs mt-4 tracking-widest uppercase">
                Tap to flip
              </p>
            )}

            {/* Bottom decorative border */}
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-sindoor via-turmeric to-sindoor" />

            {/* Corner ornaments */}
            <div className="absolute top-6 left-6 w-6 h-6 border-t border-l border-turmeric/30" />
            <div className="absolute top-6 right-6 w-6 h-6 border-t border-r border-turmeric/30" />
            <div className="absolute bottom-6 left-6 w-6 h-6 border-b border-l border-turmeric/30" />
            <div className="absolute bottom-6 right-6 w-6 h-6 border-b border-r border-turmeric/30" />
          </div>
        </motion.div>
      </div>

      {/* Tap hint for mobile */}
      {!flipped && isMobile && (
        <p className="text-center font-garamond text-night/40 text-xs mt-3 tracking-widest uppercase">
          Tap to reveal
        </p>
      )}
    </motion.div>
  )
}

export default function CoupleStory({ scrollContainer }) {
  return (
    <section
      id="couple-story"
      className="relative bg-ivory min-h-screen flex items-center justify-center py-24 md:py-32 px-4 md:px-8 overflow-hidden"
      data-scroll-section
    >
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px',
        }}
      />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.p
            className="font-bengali text-sindoor/50 text-lg mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            বর ও কনে
          </motion.p>
          <motion.h2
            className="font-playfair text-night text-4xl md:text-6xl mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            The Couple
          </motion.h2>
          <motion.div
            className="flex items-center justify-center gap-3 mt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="w-16 h-px bg-turmeric/50" />
            <div className="w-2 h-2 rotate-45 bg-turmeric" />
            <div className="w-16 h-px bg-turmeric/50" />
          </motion.div>
        </div>

        {/* Cards */}
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center justify-center">
          <CoupleCard
            name="Riya Dey"
            role="The Bride"
            poeticText="She carries the warmth of a Durga Puja evening, the grace of marigold and vermilion. Her laughter echoes like bangles on a monsoon afternoon."
            image="/images/riya7.jpeg"
            delay={300}
            scrollContainer={scrollContainer}
          />
          <CoupleCard
            name="Abhijeet Dey "
            role="The Groom"
            poeticText="He arrives like the first rain on Poila Boishakh — certain, gentle, and quietly joyful. His love is steadfast like the Ganga at dawn."
            image="/images/abhi1.jpeg"
            delay={700}
            scrollContainer={scrollContainer}
          />
        </div>
      </div>
    </section>
  )
}
