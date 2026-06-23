import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ImageDivider({
  scrollContainer,
  image,
  quote,
  quoteBengali,
  height = 'h-[50vh] md:h-[60vh]',
}) {
  const sectionRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current || !imgRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { yPercent: -15 },
        {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            scroller: scrollContainer || undefined,
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [scrollContainer])

  return (
    <section
      ref={sectionRef}
      className={`relative ${height} overflow-hidden`}
      data-scroll-section
    >
      {/* Parallax image */}
      <div
        ref={imgRef}
        className="absolute w-full h-[130%] -top-[15%] left-0 will-change-transform"
      >
        <img
          src={image}
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-night/70" />

      {/* Quote content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <motion.blockquote
          className="max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="font-cormorant text-shankha text-2xl md:text-4xl italic leading-relaxed">
            &ldquo;{quote}&rdquo;
          </p>
          {quoteBengali && (
            <p className="font-bengali text-turmeric/60 text-base md:text-lg mt-4">
              {quoteBengali}
            </p>
          )}
        </motion.blockquote>

        {/* Ornamental divider */}
        <motion.div
          className="flex items-center gap-3 mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <div className="w-8 h-px bg-turmeric/40" />
          <svg width="10" height="10" viewBox="0 0 10 10" fill="#D4A017" opacity="0.4">
            <path d="M5 0 L6.5 3.5 L10 5 L6.5 6.5 L5 10 L3.5 6.5 L0 5 L3.5 3.5Z" />
          </svg>
          <div className="w-8 h-px bg-turmeric/40" />
        </motion.div>
      </div>
    </section>
  )
}
