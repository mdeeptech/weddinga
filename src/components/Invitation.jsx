import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function InvitationMotif({ isMobile }) {
  return (
    <svg
      viewBox="0 0 160 160"
      className={`${isMobile ? 'w-14 h-14' : 'w-20 h-20 md:w-24 md:h-24'} mx-auto mb-1 md:mb-4 text-turmeric`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {/* Crossed Shehnais */}
      <g opacity="0.6">
        <line x1="35" y1="35" x2="125" y2="125" strokeWidth="1.8" />
        <path d="M120 120 C123 117 130 120 133 123 C136 126 139 133 136 136 C133 139 126 136 123 133 C120 130 117 123 120 120 Z" fill="currentColor" />
        <path d="M35 35 C33 37 30 36 29 34 C28 32 29 29 31 28 C33 27 36 28 37 30 C38 32 37 35 35 35 Z" fill="currentColor" />
        <path d="M60 60 Q68 55 66 68 T76 76" stroke="#B5002A" strokeWidth="0.8" />

        <line x1="125" y1="35" x2="35" y2="125" strokeWidth="1.8" />
        <path d="M40 120 C37 117 30 120 27 123 C24 126 21 133 24 136 C27 139 34 136 37 133 C40 130 43 123 40 120 Z" fill="currentColor" />
        <path d="M125 35 C127 37 130 36 131 34 C132 32 131 29 129 28 C127 27 124 28 123 30 C122 32 123 35 125 35 Z" fill="currentColor" />
        <path d="M100 60 Q92 55 94 68 T84 76" stroke="#B5002A" strokeWidth="0.8" />
      </g>

      {/* Center Sacred Kalash */}
      <g transform="translate(48, 48)">
        <path
          d="M18 50 Q5 50 8 38 Q11 24 30 22 Q49 24 52 38 Q55 50 42 50 Z"
          fill="#FDF6E3"
          stroke="#B5002A"
          strokeWidth="1.8"
        />
        <path
          d="M26 38 L34 38 M30 34 L30 42"
          stroke="#B5002A"
          strokeWidth="1"
        />
        <path d="M20 22 L40 22" stroke="#B5002A" strokeWidth="1.8" />
        <ellipse cx="30" cy="20" rx="11" ry="3.5" fill="#FAF7F0" stroke="#B5002A" strokeWidth="1.5" />
        <path d="M22 18 Q14 5 20 0 Q27 5 28 18 Z" fill="#D4A017" opacity="0.3" stroke="#D4A017" strokeWidth="0.8" />
        <path d="M30 18 Q30 2 30 -2 Q30 2 30 18 Z" fill="#D4A017" opacity="0.4" stroke="#D4A017" strokeWidth="0.8" />
        <path d="M38 18 Q46 5 40 0 Q33 5 32 18 Z" fill="#D4A017" opacity="0.3" stroke="#D4A017" strokeWidth="0.8" />
        <path
          d="M21 18 C20 12 24 5 30 5 C36 5 40 12 39 18 Z"
          fill="#FAF7F0"
          stroke="#B5002A"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  )
}

function CardCorner({ className }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 12 Q24 12 28 20 Q32 28 20 32 Q12 24 12 12 Z" fill="currentColor" opacity="0.1" />
      <path d="M12 12 Q24 12 28 20 Q32 28 20 32 Q12 24 12 12 Z" />
      <path d="M12 12 L4 12 M12 12 L12 4" strokeWidth="2.5" />
      <path d="M 4,24 Q 20,20 24,4" opacity="0.8" />
      <circle cx="28" cy="28" r="2" fill="currentColor" />
    </svg>
  )
}

export default function Invitation() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { amount: 0.35, once: true })
  const [isOpen, setIsOpen] = useState(false)
  const [petals, setPetals] = useState([])
  const [isMobile, setIsMobile] = useState(false)

  // Track window width for mobile responsiveness
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Open automatically once scrolled into view
  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setIsOpen(true), 600)
      return () => clearTimeout(timer)
    }
  }, [isInView])

  // Falling petals effect triggered on open
  useEffect(() => {
    if (isOpen) {
      const newPetals = Array.from({ length: 30 }).map((_, i) => ({
        id: Math.random() + i,
        x: Math.random() * 100,
        y: -10,
        size: 8 + Math.random() * 12,
        speedY: 1 + Math.random() * 2,
        speedX: -0.6 + Math.random() * 1.2,
        rotation: Math.random() * 360,
        rotationSpeed: -3 + Math.random() * 6,
        opacity: 0.85,
        color: Math.random() > 0.4 ? '#B5002A' : '#D4A017', // red or gold petals
      }))
      setPetals(newPetals)
    }
  }, [isOpen])

  // Animate petals falling down
  useEffect(() => {
    if (petals.length === 0) return
    let animId
    const update = () => {
      setPetals((prev) =>
        prev
          .map((p) => ({
            ...p,
            y: p.y + p.speedY,
            x: p.x + p.speedX,
            rotation: p.rotation + p.rotationSpeed,
            opacity: p.opacity - 0.002, // slow fade out
          }))
          .filter((p) => p.opacity > 0 && p.y < 120)
      )
      animId = requestAnimationFrame(update)
    }
    animId = requestAnimationFrame(update)
    return () => cancelAnimationFrame(animId)
  }, [petals])

  return (
    <section
      id="invitation"
      ref={containerRef}
      className="relative bg-ivory pt-56 pb-24 md:pt-80 md:pb-36 px-4 md:px-8 overflow-visible"
      data-scroll-section
    >
      {/* Background traditional Alpona watermark */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] flex items-center justify-center overflow-hidden">
        <svg viewBox="0 0 500 500" className="w-[140%] h-[140%] text-sindoor">
          <circle cx="250" cy="250" r="220" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
          <circle cx="250" cy="250" r="180" stroke="currentColor" strokeWidth="1.5" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 250 250)`}>
              <circle cx="250" cy="70" r="4" fill="currentColor" />
            </g>
          ))}
        </svg>
      </div>

      {/* Falling Flower Petals Overlay */}
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute pointer-events-none text-lg select-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            fontSize: `${p.size}px`,
            color: p.color,
            transform: `rotate(${p.rotation}deg)`,
            opacity: p.opacity,
            zIndex: 50,
          }}
        >
          ✿
        </div>
      ))}

      {/* Interactive Envelope Widget */}
      <div
        className="relative w-full max-w-lg md:max-w-2xl mx-auto h-[340px] md:h-[450px] bg-[#8B1C33] border-b-4 border-sindoor shadow-2xl rounded-b-sm"
        style={{ perspective: '1500px' }}
      >
        {/* Envelope Back Plate */}
        <div className="absolute inset-0 bg-[#7B172C] rounded-b-sm pointer-events-none" />

        {/* 1. Inside sliding invitation card */}
        <motion.div
          className="absolute left-3 right-3 sm:left-4 sm:right-4 bg-shankha p-4 sm:p-6 md:p-10 rounded-sm border border-turmeric/20 shadow-xl overflow-hidden"
          style={{ bottom: '15px', height: isMobile ? '320px' : '430px' }}
          animate={isOpen ? { y: isMobile ? -180 : -260, scale: 1, zIndex: 20 } : { y: 0, scale: 0.96, zIndex: 5 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Inner ornate borders */}
          <div className="absolute inset-2 border border-sindoor/15 pointer-events-none rounded-sm" />
          <div className="absolute inset-3 border border-turmeric/10 pointer-events-none rounded-sm" />

          {/* Card Corner Accents */}
          <CardCorner className="absolute top-3 left-3 w-8 h-8 text-sindoor pointer-events-none" />
          <CardCorner className="absolute top-3 right-3 w-8 h-8 text-sindoor pointer-events-none rotate-90" />
          <CardCorner className="absolute bottom-3 right-3 w-8 h-8 text-sindoor pointer-events-none rotate-180" />
          <CardCorner className="absolute bottom-3 left-3 w-8 h-8 text-sindoor pointer-events-none -rotate-90" />

          {/* Invitation Content Layout */}
          <div className="text-center h-full flex flex-col justify-between py-1 relative z-10">
            {/* Header Motif */}
            <InvitationMotif isMobile={isMobile} />

            {/* Invocations */}
            <div>
              <p className="font-bengali text-sindoor text-[10px] sm:text-xs tracking-wide mb-0.5">
                || শ্রী শ্রী প্রজাপতয়ে নমঃ ||
              </p>
              <h2 className="font-bengali text-sindoor text-xl sm:text-2xl md:text-4xl font-bold leading-tight">
                নিমন্ত্রণ পত্র
              </h2>
              <div className="font-cormorant text-turmeric text-[8px] sm:text-[9px] tracking-[0.3em] uppercase">
                Formal Invitation
              </div>
            </div>

            {/* Text message */}
            <p className="font-garamond text-night/80 text-xs sm:text-sm md:text-base leading-relaxed max-w-lg mx-auto px-2">
              With the divine blessings of our families, we cordially invite you to celebrate the auspicious union and wedding ceremony of our beloved children
            </p>

            {/* Couple names */}
            <div className="my-1 sm:my-2">
              <h3 className="font-playfair text-sindoor text-lg sm:text-2xl md:text-3xl font-bold tracking-wide leading-none">
                Abhijeet Dey
              </h3>
              <p className="font-cormorant text-turmeric text-sm sm:text-base italic my-0.5">&amp;</p>
              <h3 className="font-playfair text-sindoor text-lg sm:text-2xl md:text-3xl font-bold tracking-wide leading-none">
                Riya Dey
              </h3>
            </div>

            {/* Event Timing Details */}
            <div className="grid grid-cols-2 divide-x divide-turmeric/20 text-center border-t border-b border-turmeric/10 py-1.5 my-1 max-w-md mx-auto w-full">
              <div>
                <span className="font-cormorant text-turmeric text-[8px] sm:text-[9px] uppercase tracking-widest block mb-0.5">
                  The Date
                </span>
                <p className="font-playfair text-night text-[10px] sm:text-xs md:text-sm font-bold leading-none">
                  12th July 2026
                </p>
              </div>
              <div>
                <span className="font-cormorant text-turmeric text-[8px] sm:text-[9px] uppercase tracking-widest block mb-0.5">
                  The Venue
                </span>
                <p className="font-playfair text-night text-[10px] sm:text-xs md:text-sm font-bold leading-none">
                  Ideal Club, Sapatgram
                </p>
              </div>
            </div>

            {/* Footer closing signatures */}
            <div>
              <p className="font-garamond italic text-sindoor text-[10px] sm:text-xs leading-none">
                &ldquo;Together, we look forward to welcoming you.&rdquo;
              </p>
              <p className="font-cormorant text-night/50 text-[8px] sm:text-[9px] uppercase tracking-widest mt-1">
                — Dey &amp; Dey Families
              </p>
            </div>
          </div>
        </motion.div>

        {/* 2. Top folding flap */}
        <motion.div
          className="absolute top-0 left-0 w-full h-[170px] md:h-[225px] z-30"
          style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
          animate={isOpen ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 30 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
        >
          {/* Outer side of flap (stretching triangular flap using preserveAspectRatio) */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full filter drop-shadow-md" fill="#9C1F37" stroke="#D4A017" strokeWidth="1">
            <path d="M 0,0 L 50,100 L 100,0 Z" />
            <path d="M 2,0 L 50,96 L 98,0" stroke="#D4A017" strokeWidth="0.5" strokeDasharray="1.5 1.5" opacity="0.5" fill="none" />
          </svg>
        </motion.div>

        {/* 3. Front cover layer (pocket) */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          <div className="absolute bottom-0 left-0 w-full h-[204px] md:h-[270px]">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full filter drop-shadow-xl" fill="#8B1C33" stroke="#D4A017" strokeWidth="0.8">
              <path d="M 0,40 L 50,65 L 100,40 L 100,100 L 0,100 Z" />
              <path d="M 0,43 L 50,68 L 100,43" stroke="#D4A017" strokeWidth="0.6" strokeDasharray="1.5 1.5" opacity="0.5" fill="none" />
            </svg>
          </div>
        </div>

        {/* 4. Wax Seal Button */}
        <motion.div
          className="absolute left-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-turmeric flex items-center justify-center shadow-2xl cursor-pointer z-40 border-2 border-shankha"
          style={{
            x: '-50%',
            y: '-50%',
            top: isMobile ? '170px' : '225px', // sits exactly on the bottom tip of flap
          }}
          animate={isOpen ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          onClick={(e) => {
            e.stopPropagation()
            setIsOpen(true)
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg viewBox="0 0 40 40" className="w-10 h-10 sm:w-12 sm:h-12 text-sindoor" fill="currentColor">
            <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="1.2" fill="none" opacity="0.6" />
            <text x="20" y="24" textAnchor="middle" fontSize="12" fontFamily="Playfair Display" fontWeight="bold">A&amp;R</text>
          </svg>
        </motion.div>
      </div>

      {/* Manual Open/Close triggers */}
      <div className="text-center mt-8">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-2 bg-sindoor text-shankha font-garamond px-6 py-2 tracking-widest text-sm uppercase rounded-sm shadow-md hover:bg-turmeric transition-colors"
        >
          {isOpen ? 'Close Envelope' : 'Open Envelope'}
        </button>
      </div>
    </section>
  )
}
