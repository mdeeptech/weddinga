import { useRef } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'

function IllustratedMap() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-auto"
      fill="none"
      aria-label="Illustrated map showing venue location near Ideal Club, Sapatgram"
    >
      {/* Postcard double-line border */}
      <rect x="4" y="4" width="392" height="292" stroke="#D4A017" strokeWidth="3" rx="4" />
      <rect x="10" y="10" width="380" height="280" stroke="#D4A017" strokeWidth="1" rx="2" />

      {/* Background */}
      <rect x="12" y="12" width="376" height="276" fill="#FDF6E3" rx="2" />

      {/* Grid lines */}
      {[80, 140, 200, 260, 320].map((x) => (
        <line key={`vg-${x}`} x1={x} y1="12" x2={x} y2="288" stroke="#D4A017" strokeWidth="0.3" opacity="0.2" />
      ))}
      {[60, 120, 180, 240].map((y) => (
        <line key={`hg-${y}`} x1="12" y1={y} x2="388" y2={y} stroke="#D4A017" strokeWidth="0.3" opacity="0.2" />
      ))}

      {/* Main road */}
      <line x1="40" y1="180" x2="360" y2="180" stroke="#1A1A2E" strokeWidth="4" opacity="0.3" />
      <line x1="40" y1="180" x2="360" y2="180" stroke="#D4A017" strokeWidth="1.5" strokeDasharray="8 4" />

      {/* Road label */}
      <text x="200" y="198" textAnchor="middle" fill="#1A1A2E" opacity="0.5" fontSize="10" fontFamily="EB Garamond">
        Sapatgram Road
      </text>

      {/* Side road */}
      <line x1="220" y1="100" x2="220" y2="180" stroke="#1A1A2E" strokeWidth="2.5" opacity="0.2" />

      {/* Ideal Club building */}
      <rect x="175" y="110" width="90" height="55" fill="#FAF7F0" stroke="#1A1A2E" strokeWidth="1.5" rx="2" />
      <rect x="185" y="118" width="16" height="20" stroke="#1A1A2E" strokeWidth="0.8" opacity="0.4" />
      <rect x="209" y="118" width="16" height="20" stroke="#1A1A2E" strokeWidth="0.8" opacity="0.4" />
      <rect x="233" y="118" width="16" height="20" stroke="#1A1A2E" strokeWidth="0.8" opacity="0.4" />
      <rect x="205" y="142" width="30" height="23" stroke="#1A1A2E" strokeWidth="1" fill="#FDF6E3" />

      {/* Flag on building */}
      <line x1="250" y1="110" x2="250" y2="88" stroke="#1A1A2E" strokeWidth="1" />
      <path d="M250 88 L268 94 L250 100Z" fill="#E87722" opacity="0.8" />

      {/* Building label */}
      <text x="220" y="155" textAnchor="middle" fill="#1A1A2E" fontSize="9" fontFamily="Playfair Display" fontWeight="bold">
        IDEAL CLUB
      </text>

      {/* Venue pin marker */}
      <g transform="translate(220, 60)">
        <path d="M0 24 C0 24 -12 12 -12 6 C-12 -2 -6 -8 0 -8 C6 -8 12 -2 12 6 C12 12 0 24 0 24Z" fill="#B5002A" />
        <circle cx="0" cy="5" r="4" fill="#FDF6E3" />
        <circle cx="0" cy="5" r="2" fill="#B5002A" />
      </g>

      {/* Trees */}
      {[
        { x: 100, y: 130 },
        { x: 130, y: 145 },
        { x: 310, y: 125 },
        { x: 340, y: 140 },
      ].map((tree, i) => (
        <g key={`tree-${i}`} transform={`translate(${tree.x}, ${tree.y})`}>
          <circle cx="0" cy="-12" r="12" fill="#4a7c59" opacity="0.5" />
          <circle cx="0" cy="-14" r="9" fill="#5a9c6a" opacity="0.4" />
          <line x1="0" y1="0" x2="0" y2="-5" stroke="#8B6914" strokeWidth="2" />
        </g>
      ))}

      {/* Compass rose */}
      <g transform="translate(55, 55)">
        <circle cx="0" cy="0" r="14" stroke="#D4A017" strokeWidth="0.5" fill="none" />
        <text x="0" y="-18" textAnchor="middle" fill="#D4A017" fontSize="8" fontFamily="Cormorant Garamond">N</text>
        <line x1="0" y1="-12" x2="0" y2="-6" stroke="#D4A017" strokeWidth="1" />
        <line x1="0" y1="6" x2="0" y2="12" stroke="#D4A017" strokeWidth="0.5" />
        <line x1="-12" y1="0" x2="-6" y2="0" stroke="#D4A017" strokeWidth="0.5" />
        <line x1="6" y1="0" x2="12" y2="0" stroke="#D4A017" strokeWidth="0.5" />
        <path d="M0 -6 L2 0 L0 6 L-2 0Z" fill="#D4A017" opacity="0.6" />
      </g>

      {/* Location label at bottom */}
      <text x="200" y="265" textAnchor="middle" fill="#B5002A" fontSize="11" fontFamily="Playfair Display" fontWeight="bold">
        WEDDING VENUE
      </text>
      <text x="200" y="278" textAnchor="middle" fill="#1A1A2E" opacity="0.6" fontSize="9" fontFamily="EB Garamond">
        Sapatgram, Near Ideal Club
      </text>
    </svg>
  )
}

function AlponaCorner({ className }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="1.2">
      {/* Decorative leaf (Kolka) pointing diagonally towards center (100, 100) */}
      <path d="M 10,10 C 25,10 45,25 55,55 C 25,45 10,25 10,10 Z" fill="currentColor" opacity="0.12" />
      <path d="M 10,10 C 25,10 45,25 55,55 C 25,45 10,25 10,10 Z" />
      
      {/* Radiating curves */}
      <path d="M 0,30 Q 15,25 25,0" />
      <path d="M 0,45 C 20,40 40,20 40,0" />
      <path d="M 0,60 C 25,55 55,25 55,0" strokeDasharray="3 2" />

      {/* Decorative teardrops and dots */}
      <circle cx="42" cy="42" r="2.5" fill="currentColor" />
      <circle cx="20" cy="50" r="1.5" fill="currentColor" />
      <circle cx="50" cy="20" r="1.5" fill="currentColor" />
      <circle cx="10" cy="65" r="1" fill="currentColor" />
      <circle cx="65" cy="10" r="1" fill="currentColor" />
    </svg>
  )
}

export default function VenueCard() {
  const cardRef = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-0.5, 0.5], ['12deg', '-12deg'])
  const rotateY = useTransform(x, [-0.5, 0.5], ['-12deg', '12deg'])

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  const handleMouse = (e) => {
    if (isMobile) return
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <section
      id="venue"
      className="bg-ivory py-20 md:py-32 px-4"
      data-scroll-section
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-cormorant text-sindoor/60 tracking-[0.4em] text-sm uppercase mb-3">
            The Venue
          </p>
          <h2 className="font-playfair text-night text-4xl md:text-5xl mb-4">
            Where We Celebrate
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="w-16 h-px bg-turmeric/50" />
            <div className="w-2 h-2 rotate-45 bg-turmeric" />
            <div className="w-16 h-px bg-turmeric/50" />
          </div>
        </div>

        {/* Two-column layout */}
        <motion.div
          ref={cardRef}
          className="relative flex flex-col md:flex-row gap-8 md:gap-12 items-center bg-shankha rounded-sm shadow-2xl overflow-hidden ring-1 ring-turmeric/20"
          style={!isMobile ? { rotateX, rotateY, transformPerspective: 1000 } : {}}
          onMouseMove={handleMouse}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative inner border frame */}
          <div className="absolute inset-3 border border-turmeric/15 rounded-sm pointer-events-none z-10" />

          {/* Corner Alpona Ornaments */}
          <AlponaCorner className="absolute top-3 left-3 w-12 h-12 text-turmeric/40 pointer-events-none z-10" />
          <AlponaCorner className="absolute top-3 right-3 w-12 h-12 text-turmeric/40 pointer-events-none z-10 rotate-90" />
          <AlponaCorner className="absolute bottom-3 right-3 w-12 h-12 text-turmeric/40 pointer-events-none z-10 rotate-180" />
          <AlponaCorner className="absolute bottom-3 left-3 w-12 h-12 text-turmeric/40 pointer-events-none z-10 -rotate-90" />

          {/* Left: Illustrated map */}
          <div className="w-full md:w-1/2 p-4 md:p-8 relative z-10">
            <IllustratedMap />
          </div>

          {/* Right: Address details */}
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative z-10">
            <h3 className="font-playfair text-3xl md:text-4xl text-night mb-2">
              Sapatgram
            </h3>
            <p className="font-garamond italic text-sindoor text-lg md:text-xl mb-4">
              Near Ideal Club
            </p>

            <div className="w-12 h-px bg-turmeric/50 mb-6" />

            <p className="font-garamond text-night/70 text-base md:text-lg mb-1">
              Dist. Dhubri, Assam
            </p>
            <p className="font-cormorant tracking-widest text-turmeric text-sm mb-8">
              PIN 783337
            </p>

            <a
              href="https://maps.google.com/?q=Sapatgram+Near+Ideal+Club+Dhubri+Assam+783337"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-marigold underline-offset-4 hover:underline font-garamond text-lg group"
              id="get-directions-link"
            >
              Get Directions
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="transition-transform group-hover:translate-x-1"
              >
                <path d="M5 10 L14 10 M10 6 L14 10 L10 14" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
