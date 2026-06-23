import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const galleryImages = [
  { src: '/images/riya7.jpeg', caption: 'The Bride — Riya Dey', span: 'col-span-1 row-span-2', height: 'h-[400px] md:h-[500px]', position: 'object-top' },
  { src: '/images/pand.jpeg', caption: 'The Mandap', span: 'col-span-1 row-span-1', height: 'h-[240px]' },
  { src: '/images/haldi.png', caption: 'Gaye Holud', span: 'col-span-1 row-span-1', height: 'h-[240px]' },
  { src: '/images/abhi1.jpeg', caption: 'The Groom — Abhijeet Dey', span: 'col-span-1 row-span-2', height: 'h-[400px] md:h-[500px]', position: 'object-top' },
  { src: '/images/ric.jpeg', caption: 'Sacred Rituals', span: 'col-span-1 row-span-1', height: 'h-[240px]' },
  { src: '/images/riya6.jpeg', caption: 'Together Forever', span: 'col-span-1 row-span-1', height: 'h-[240px]' },
]

function Lightbox({ image, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-night/95 backdrop-blur-sm cursor-pointer p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative max-w-4xl max-h-[85vh] w-full"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.src}
          alt={image.caption}
          className="w-full h-full object-contain rounded-sm"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-night/90 to-transparent p-6">
          <p className="font-playfair text-shankha text-xl">{image.caption}</p>
        </div>
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-night/50 text-shankha rounded-full hover:bg-sindoor transition-colors"
          aria-label="Close lightbox"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2">
            <line x1="2" y1="2" x2="14" y2="14" />
            <line x1="14" y1="2" x2="2" y2="14" />
          </svg>
        </button>
      </motion.div>
    </motion.div>
  )
}

export default function Gallery({ scrollContainer }) {
  const sectionRef = useRef(null)
  const itemRefs = useRef([])
  const imgRefs = useRef([])
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Reveal items on scroll
      itemRefs.current.forEach((item, i) => {
        if (!item) return
        gsap.fromTo(
          item,
          { y: 60, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              scroller: scrollContainer || undefined,
              trigger: item,
              start: 'top 85%',
            },
          }
        )
      })

      // Parallax translation on images
      imgRefs.current.forEach((img, i) => {
        if (!img) return
        const parent = itemRefs.current[i]
        if (!parent) return
        gsap.fromTo(
          img,
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
              scroller: scrollContainer || undefined,
              trigger: parent,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [scrollContainer])

  return (
    <>
      <section
        id="gallery"
        ref={sectionRef}
        className="relative bg-night py-24 md:py-32 px-4"
        data-scroll-section
      >
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <motion.p
              className="font-bengali text-turmeric/50 text-lg mb-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              স্মৃতি
            </motion.p>
            <motion.h2
              className="font-playfair text-shankha text-4xl md:text-6xl mb-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Captured Moments
            </motion.h2>
            <motion.div
              className="flex items-center justify-center gap-3 mt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="w-16 h-px bg-turmeric/40" />
              <div className="w-2 h-2 rotate-45 bg-turmeric/50" />
              <div className="w-16 h-px bg-turmeric/40" />
            </motion.div>
          </div>

          {/* Gallery grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((image, i) => (
              <motion.div
                key={image.caption}
                ref={(el) => (itemRefs.current[i] = el)}
                className={`relative group cursor-pointer overflow-hidden rounded-sm ${image.span} ${image.height}`}
                onClick={() => setSelectedImage(image)}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  ref={(el) => (imgRefs.current[i] = el)}
                  className="absolute inset-0 w-full h-[120%] -top-[10%] transform-gpu will-change-transform"
                >
                  <img
                    src={image.src}
                    alt={image.caption}
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${image.position || 'object-center'}`}
                    loading="lazy"
                  />
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5 z-10">
                  <div>
                    <p className="font-playfair text-shankha text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {image.caption}
                    </p>
                    <div className="w-8 h-px bg-turmeric mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </div>
                </div>
                {/* Gold border on hover */}
                <div className="absolute inset-0 ring-2 ring-turmeric/0 group-hover:ring-turmeric/40 transition-all duration-500 rounded-sm z-10" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <Lightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
        )}
      </AnimatePresence>
    </>
  )
}
