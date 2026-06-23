import { useEffect, useRef, useMemo } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AlponaMandala from './AlponaMandala'

gsap.registerPlugin(ScrollTrigger)

const textContainerVariants = {
  animate: {
    transition: { staggerChildren: 0.18, delayChildren: 0.5 },
  },
}

const textChildVariants = {
  initial: { y: 80, opacity: 0, filter: 'blur(8px)' },
  animate: {
    y: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
  },
}

function FloatingPetal({ index, style }) {
  const petalRef = useRef(null)

  useEffect(() => {
    if (!petalRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const duration = 8 + Math.random() * 10
    const delay = Math.random() * 10
    const xDrift = -30 + Math.random() * 60

    gsap.set(petalRef.current, { willChange: 'transform' })
    gsap.to(petalRef.current, {
      y: '110vh',
      x: `+=${xDrift}`,
      rotation: 360 * (Math.random() > 0.5 ? 1 : -1),
      duration,
      repeat: -1,
      delay,
      ease: 'none',
    })

    return () => gsap.killTweensOf(petalRef.current)
  }, [])

  const petalColors = ['#B5002A', '#D4A017', '#E87722', '#FAF7F0']
  const color = petalColors[index % petalColors.length]

  return (
    <div ref={petalRef} className="absolute pointer-events-none" style={style}>
      <svg width="20" height="28" viewBox="0 0 20 28" fill="none">
        <path d="M10 0 C15 7 20 14 10 28 C0 14 5 7 10 0Z" fill={color} opacity="0.5" />
      </svg>
    </div>
  )
}

export default function Hero({ scrollContainer }) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  const petalCount = isMobile ? 8 : 25
  const heroRef = useRef(null)
  const bgImgRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    if (!heroRef.current || !bgImgRef.current || !contentRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Background Image Parallax
      gsap.fromTo(
        bgImgRef.current,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            scroller: scrollContainer || undefined,
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      )

      // Content text parallax (scrolls slightly slower to create a layered effect)
      gsap.fromTo(
        contentRef.current,
        { y: 0 },
        {
          y: 100,
          ease: 'none',
          scrollTrigger: {
            scroller: scrollContainer || undefined,
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, heroRef)

    return () => ctx.revert()
  }, [scrollContainer])

  const petals = useMemo(() => {
    return Array.from({ length: petalCount }).map((_, i) => ({
      index: i,
      style: {
        top: `${-10 + Math.random() * 20}%`,
        left: `${Math.random() * 100}%`,
      },
    }))
  }, [petalCount])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative h-screen overflow-hidden flex items-center justify-center"
      data-scroll-section
    >
      {/* Full-bleed background image with overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgImgRef}
          src="/images/hero-bg.png"
          alt=""
          className="absolute left-0 w-full h-[120%] top-[-10%] object-cover will-change-transform"
          aria-hidden="true"
        />
        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-night/80 via-night/60 to-night/90 z-10" />
        {/* Warm color wash */}
        <div className="absolute inset-0 bg-sindoor/10 mix-blend-multiply z-10" />
      </div>

      {/* Alpona mandala watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center z-[1] pointer-events-none"
        data-scroll
        data-scroll-speed="-1.5"
      >
        <AlponaMandala
          className="text-turmeric opacity-[0.08]"
          animate={true}
          size={Math.min(700, typeof window !== 'undefined' ? window.innerWidth * 0.9 : 700)}
        />
      </div>

      {/* Floating petals */}
      {petals.map((petal) => (
        <FloatingPetal key={petal.index} index={petal.index} style={petal.style} />
      ))}

      {/* Main content wrapper with GSAP ScrollTrigger parallax */}
      <div ref={contentRef} className="relative z-10 text-center px-4 max-w-4xl mx-auto w-full">
        <motion.div
          className="w-full"
          variants={textContainerVariants}
          initial="initial"
          animate="animate"
        >
          {/* Bengali invocation */}
          <motion.div variants={textChildVariants} className="mb-6">
            <span className="font-bengali text-turmeric text-lg md:text-xl tracking-widest inline-block border-b border-turmeric/30 pb-2">
              শুভ বিবাহ
            </span>
          </motion.div>

          {/* Couple names */}
          <motion.h1 variants={textChildVariants} className="mb-6">
            <span className="font-playfair text-shankha text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold block leading-none">
             Abhijeet
            </span>
            <span className="font-cormorant text-turmeric text-3xl md:text-4xl italic block my-3 md:my-5">
              &amp;
            </span>
            <span className="font-playfair text-shankha text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold block leading-none">
              Riya
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={textChildVariants}
            className="font-cormorant text-shankha/70 text-xl md:text-3xl italic mt-4"
          >
            Together, Forever
          </motion.p>

          {/* Ornamental divider */}
          <motion.div variants={textChildVariants} className="mt-8 flex justify-center items-center">
            <div className="w-12 md:w-20 h-px bg-gradient-to-r from-transparent to-turmeric/60" />
            <svg width="20" height="20" viewBox="0 0 20 20" className="mx-3 text-turmeric" fill="currentColor">
              <path d="M10 0 L12.5 7.5 L20 10 L12.5 12.5 L10 20 L7.5 12.5 L0 10 L7.5 7.5Z" opacity="0.6" />
            </svg>
            <div className="w-12 md:w-20 h-px bg-gradient-to-l from-transparent to-turmeric/60" />
          </motion.div>

          {/* Date & venue */}
          <motion.div variants={textChildVariants} className="mt-8">
            <p className="font-playfair text-turmeric text-lg md:text-2xl tracking-wider mb-2">
              12 · 07 · 2026
            </p>
            <p className="font-garamond text-shankha/40 text-sm tracking-[0.3em] uppercase">
              Sapatgram · Dhubri · Assam
            </p>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="mt-12 md:mt-16"
            variants={textChildVariants}
          >
            <motion.div
              className="flex flex-col items-center cursor-pointer"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="font-cormorant text-shankha/30 text-xs tracking-[0.4em] uppercase mb-2">
                Scroll to Explore
              </span>
              <svg width="20" height="30" viewBox="0 0 20 30" stroke="#D4A017" strokeWidth="1.5" fill="none" opacity="0.4">
                <rect x="6" y="0" width="8" height="14" rx="4" />
                <line x1="10" y1="4" x2="10" y2="8" />
                <path d="M4 18 L10 24 L16 18" />
              </svg>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-night to-transparent z-20 pointer-events-none" />
    </section>
  )
}
