import { useEffect, useRef, useMemo } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function FloatingPetal({ index }) {
  const petalRef = useRef(null)

  useEffect(() => {
    if (!petalRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const duration = 10 + Math.random() * 12
    const delay = Math.random() * 8

    gsap.set(petalRef.current, { willChange: 'transform' })
    gsap.to(petalRef.current, {
      y: '110vh',
      x: `+=${-40 + Math.random() * 80}`,
      rotation: 360 * (Math.random() > 0.5 ? 1 : -1),
      duration,
      repeat: -1,
      delay,
      ease: 'none',
    })

    return () => gsap.killTweensOf(petalRef.current)
  }, [])

  const colors = ['#D4A017', '#E87722', '#B5002A']
  const color = colors[index % colors.length]

  return (
    <div
      ref={petalRef}
      className="absolute pointer-events-none"
      style={{
        top: `${-5 + Math.random() * 15}%`,
        left: `${Math.random() * 100}%`,
      }}
    >
      <svg width="16" height="22" viewBox="0 0 16 22" fill="none">
        <path d="M8 0 C12 5 16 11 8 22 C0 11 4 5 8 0Z" fill={color} opacity="0.35" />
      </svg>
    </div>
  )
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
}

const childVariants = {
  hidden: { y: 40, opacity: 0, filter: 'blur(4px)' },
  visible: {
    y: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function RSVP({ scrollContainer }) {
  const ref = useRef(null)
  const rsvpRef = useRef(null)
  const bgImgRef = useRef(null)
  const isInView = useInView(ref, { amount: 0.3, once: true })

  useEffect(() => {
    if (!rsvpRef.current || !bgImgRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgImgRef.current,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            scroller: scrollContainer || undefined,
            trigger: rsvpRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, rsvpRef)

    return () => ctx.revert()
  }, [scrollContainer])

  const petals = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => i)
  }, [])

  return (
    <section
      id="rsvp"
      ref={rsvpRef}
      className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4 overflow-hidden"
      data-scroll-section
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgImgRef}
          src="/images/couple.png"
          alt=""
          className="absolute left-0 w-full h-[120%] top-[-10%] object-cover will-change-transform"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-night/85 backdrop-blur-[2px] z-10" />
      </div>

      {/* Floating petals */}
      {petals.map((i) => (
        <FloatingPetal key={i} index={i} />
      ))}

      {/* Content */}
      <motion.div
        ref={ref}
        className="relative z-20 text-center max-w-2xl mx-4 md:mx-auto bg-night/60 backdrop-blur-md border border-turmeric/20 p-8 md:p-12 rounded-sm shadow-2xl"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <motion.p
          variants={childVariants}
          className="font-cormorant text-shankha/60 tracking-[0.4em] text-xs md:text-sm uppercase mb-4"
        >
          Join Us in
        </motion.p>

        <motion.h2
          variants={childVariants}
          className="font-playfair text-turmeric text-5xl md:text-7xl lg:text-8xl mb-6"
        >
          Celebration
        </motion.h2>

        <motion.p
          variants={childVariants}
          className="font-garamond italic text-shankha/80 text-xl md:text-2xl mb-3 leading-relaxed"
        >
          Your presence is our greatest blessing
        </motion.p>

        <motion.p
          variants={childVariants}
          className="font-bengali text-turmeric/70 text-base md:text-lg mb-6"
        >
          আপনার উপস্থিতি আমাদের সবচেয়ে বড় আশীর্বাদ
        </motion.p>

        {/* Date & venue */}
        <motion.div variants={childVariants} className="mb-10">
          <p className="font-playfair text-shankha text-lg md:text-xl tracking-wide">
            12 July 2026
          </p>
          <p className="font-garamond text-shankha/50 text-sm mt-1">
            Sapatgram · Near Ideal Club · Dhubri, Assam
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          variants={childVariants}
          className="flex items-center justify-center gap-3 mb-10"
        >
          <div className="w-16 h-px bg-turmeric/30" />
          <svg width="12" height="12" viewBox="0 0 12 12" fill="#D4A017" opacity="0.5">
            <path d="M6 0 L7.5 4.5 L12 6 L7.5 7.5 L6 12 L4.5 7.5 L0 6 L4.5 4.5Z" />
          </svg>
          <div className="w-16 h-px bg-turmeric/30" />
        </motion.div>

        {/* Buttons */}
        <motion.div
          variants={childVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="https://wa.me/?text=RSVP+for+Riya+%26+Abhijeet "
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-marigold text-night px-8 py-4 font-playfair tracking-widest text-sm uppercase rounded-sm shadow-lg shadow-marigold/20"
            id="whatsapp-rsvp-btn"
            whileHover={{ scale: 1.05, filter: 'brightness(1.1)' }}
            whileTap={{ scale: 0.97 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp RSVP
          </motion.a>

          <motion.a
            href="tel:+91XXXXXXXXXX"
            className="inline-flex items-center justify-center gap-3 border border-turmeric/60 text-turmeric px-8 py-4 font-playfair tracking-widest text-sm uppercase rounded-sm"
            id="call-rsvp-btn"
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(212,160,23,0.15)' }}
            whileTap={{ scale: 0.97 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
            </svg>
            Call Us
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  )
}
