import { useState, useEffect, useMemo, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const WEDDING_DATE = new Date('2026-07-12T10:00:00+05:30')

function calculateTimeLeft() {
  const now = new Date()
  const diff = WEDDING_DATE - now

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function FlipDigit({ value, label, isDays = false }) {
  const display = isDays ? String(value) : String(value).padStart(2, '0')

  return (
    <div className="flex flex-col items-center mx-1 md:mx-2.5">
      <div
        className={`relative overflow-hidden h-14 md:h-20 flex items-center justify-center bg-night/60 border border-turmeric/25 backdrop-blur-sm rounded-sm shadow-md ${
          isDays ? 'min-w-[3.2rem] md:min-w-[4.8rem] px-2' : 'w-12 md:w-16'
        }`}
      >
        {/* Card split line */}
        <div className="absolute inset-x-0 top-1/2 h-px bg-turmeric/10 z-[1] pointer-events-none" />

        <AnimatePresence mode="wait">
          <motion.span
            key={display}
            className="font-playfair text-turmeric text-2xl md:text-4xl lg:text-5xl font-bold absolute z-10"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="font-cormorant text-shankha/40 tracking-[0.2em] text-[8px] md:text-[10px] uppercase mt-2">
        {label}
      </span>
    </div>
  )
}

function formatDate(date) {
  const dd = String(date.getDate()).padStart(2, '0')
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const yyyy = date.getFullYear()
  return `${dd}.${mm}.${yyyy}`
}

function Star({ style, delay, duration }) {
  return (
    <motion.div
      className="absolute rounded-full bg-shankha"
      style={style}
      animate={{ opacity: [0.15, 0.9, 0.15] }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: 'easeInOut',
      }}
    />
  )
}

export default function Countdown({ scrollContainer }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft)
  const starsRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    // Immediately recalculate on mount
    setTimeLeft(calculateTimeLeft())
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // GSAP parallax on stars
  useEffect(() => {
    if (!starsRef.current || !sectionRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    gsap.to(starsRef.current, {
      yPercent: -30,
      ease: 'none',
      scrollTrigger: {
        scroller: scrollContainer || undefined,
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === sectionRef.current) st.kill()
      })
    }
  }, [scrollContainer])

  const stars = useMemo(() => {
    return Array.from({ length: 80 }).map((_, i) => ({
      key: i,
      style: {
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        width: `${1 + Math.random() * 2}px`,
        height: `${1 + Math.random() * 2}px`,
      },
      delay: Math.random() * 4,
      duration: 2 + Math.random() * 3,
    }))
  }, [])

  return (
    <section
      id="countdown"
      ref={sectionRef}
      className="relative bg-night min-h-screen flex flex-col items-center justify-center py-20 px-4 overflow-hidden"
      data-scroll-section
    >
      {/* Starfield */}
      <div ref={starsRef} className="absolute inset-0 pointer-events-none">
        {stars.map((star) => (
          <Star key={star.key} style={star.style} delay={star.delay} duration={star.duration} />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center">
        <motion.p
          className="font-cormorant text-shankha/60 tracking-[0.5em] text-xs md:text-sm uppercase mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Save The Date
        </motion.p>

        <motion.h2
          className="font-playfair text-turmeric text-5xl md:text-7xl lg:text-9xl mb-12"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {formatDate(WEDDING_DATE)}
        </motion.h2>

        {/* Countdown digits */}
        <motion.div
          className="flex items-center justify-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <FlipDigit value={timeLeft.days} label="Days" isDays />
          <span className="font-playfair text-turmeric/40 text-xl md:text-3xl self-center -translate-y-3 mx-1">:</span>
          <FlipDigit value={timeLeft.hours} label="Hrs" />
          <span className="font-playfair text-turmeric/40 text-xl md:text-3xl self-center -translate-y-3 mx-1">:</span>
          <FlipDigit value={timeLeft.minutes} label="Min" />
          <span className="font-playfair text-turmeric/40 text-xl md:text-3xl self-center -translate-y-3 mx-1">:</span>
          <FlipDigit value={timeLeft.seconds} label="Sec" />
        </motion.div>

        {/* Venue teaser */}
        <motion.p
          className="font-garamond text-shankha/70 text-base md:text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          Sapatgram · Near Ideal Club · Dhubri, Assam · 783337
        </motion.p>
      </div>

      {/* Top and bottom gradients */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-night to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-night to-transparent pointer-events-none" />
    </section>
  )
}
