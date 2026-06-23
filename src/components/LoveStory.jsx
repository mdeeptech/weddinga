import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const storyChapters = [
  {
    year: '2021',
    title: 'The First Glance',
    bengali: 'প্রথম দেখা',
    text: 'Two paths crossed on a rainy Guwahati evening. A shared umbrella, an accidental smile, and a conversation that felt like it had already begun lifetimes ago.',
    image: '/images/Riyadii1.jpeg',
    align: 'left',
    objectPosition: 'object-top',
  },
  {
    year: '2022',
    title: 'Falling in Love',
    bengali: 'ভালোবাসা',
    text: 'Through long midnight calls, handwritten letters tucked between book pages, and endless cups of cha — two hearts learned to beat as one.',
    image: '/images/riya2.jpeg',
    align: 'right',
  },
  {
    year: '2025',
    title: 'The Promise',
    bengali: 'প্রতিশ্রুতি',
    text: 'Under the same monsoon sky where they first met, he held her hand and whispered the words she already knew — "Forever, with you."',
    image: '/images/riya4.jpeg',
    align: 'left',
  },
  {
    year: '2026',
    title: 'The Beginning',
    bengali: 'শুরু',
    text: 'And now, surrounded by the blessings of family and the warmth of tradition, their love story becomes a sacred bond — for this life and beyond.',
    image: '/images/cake.jpeg',
    align: 'right',
  },
]

function StoryChapter({ chapter, index, scrollContainer }) {
  const ref = useRef(null)
  const imageRef = useRef(null)
  const isInView = useInView(ref, { amount: 0.3, once: true })
  const isLeft = chapter.align === 'left'

  useEffect(() => {
    if (!imageRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    gsap.fromTo(
      imageRef.current,
      { yPercent: -8, scale: 1.15 },
      {
        yPercent: 8,
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          scroller: scrollContainer || undefined,
          trigger: imageRef.current.parentNode,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    )
  }, [scrollContainer])

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      } items-center gap-8 md:gap-16 mb-16 md:mb-40`}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
    >
      {/* Image side */}
      <div className="w-full md:w-1/2 relative group">
        <div className="overflow-hidden rounded-sm shadow-2xl h-[280px] md:h-[450px] relative">
          <div ref={imageRef} className="absolute inset-0 w-full h-[116%] -top-[8%] transform-gpu">
            <img
              src={chapter.image}
              alt={chapter.title}
              className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${chapter.objectPosition || 'object-center'}`}
              loading="lazy"
            />
          </div>
        </div>
        {/* Year badge */}
        <motion.div
          className={`absolute -bottom-4 ${
            isLeft ? '-right-4 md:-right-6' : '-left-4 md:-left-6'
          } bg-sindoor text-shankha font-playfair text-2xl md:text-3xl font-bold px-5 py-2 shadow-xl z-10`}
          initial={{ scale: 0, rotate: -10 }}
          animate={isInView ? { scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4, type: 'spring', stiffness: 200 }}
        >
          {chapter.year}
        </motion.div>
        {/* Gold frame accent */}
        <div
          className={`absolute top-4 ${
            isLeft ? 'left-4' : 'right-4'
          } w-full h-full border-2 border-turmeric/30 rounded-sm -z-10 pointer-events-none`}
        />
      </div>

      {/* Text side */}
      <div className={`w-full md:w-1/2 text-center ${isLeft ? 'md:text-left md:pl-4' : 'md:text-right md:pr-4'}`}>
        <motion.p
          className="font-bengali text-turmeric/60 text-lg mb-1"
          initial={{ opacity: 0, x: isLeft ? 30 : -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {chapter.bengali}
        </motion.p>
        <motion.h3
          className="font-playfair text-shankha text-3xl md:text-4xl mb-4"
          initial={{ opacity: 0, x: isLeft ? 30 : -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {chapter.title}
        </motion.h3>
        <motion.div
          className={`w-12 h-px bg-turmeric mb-6 mx-auto ${isLeft ? 'md:ml-0 md:mr-auto' : 'md:ml-auto md:mr-0'}`}
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{ transformOrigin: isLeft ? 'left' : 'right' }}
        />
        <motion.p
          className="font-garamond text-shankha/70 text-lg md:text-xl leading-relaxed italic"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          &ldquo;{chapter.text}&rdquo;
        </motion.p>
      </div>
    </motion.div>
  )
}

export default function LoveStory({ scrollContainer }) {
  return (
    <section
      id="love-story"
      className="relative bg-night py-24 md:py-40 px-4 md:px-8 overflow-hidden"
      data-scroll-section
    >
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <svg width="100%" height="100%" viewBox="0 0 60 60" preserveAspectRatio="none">
          <defs>
            <pattern id="storyGrid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1" fill="#D4A017" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#storyGrid)" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-20 md:mb-32">
          <motion.p
            className="font-bengali text-turmeric/50 text-lg mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            আমাদের গল্প
          </motion.p>
          <motion.h2
            className="font-playfair text-shankha text-4xl md:text-6xl lg:text-7xl mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Our Love Story
          </motion.h2>
          <motion.div
            className="flex items-center justify-center gap-3 mt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="w-20 h-px bg-gradient-to-r from-transparent to-turmeric/50" />
            <svg width="16" height="16" viewBox="0 0 16 16" fill="#D4A017" opacity="0.5">
              <path d="M8 0 L10 6 L16 8 L10 10 L8 16 L6 10 L0 8 L6 6Z" />
            </svg>
            <div className="w-20 h-px bg-gradient-to-l from-transparent to-turmeric/50" />
          </motion.div>
          <motion.p
            className="font-cormorant text-shankha/40 text-lg italic mt-6 max-w-lg mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            A journey written in the stars, sealed by tradition, and celebrated with love
          </motion.p>
        </div>

        {/* Story chapters */}
        {storyChapters.map((chapter, index) => (
          <StoryChapter
            key={chapter.year}
            chapter={chapter}
            index={index}
            scrollContainer={scrollContainer}
          />
        ))}
      </div>
    </section>
  )
}
