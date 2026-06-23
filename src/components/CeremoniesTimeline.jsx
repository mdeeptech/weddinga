import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* SVG Icons for each ceremony */
function LotusSmall() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#D4A017" strokeWidth="1.5">
      <path d="M24 8 Q30 18 24 34 Q18 18 24 8Z" />
      <path d="M14 18 Q20 22 24 34 Q16 26 14 18Z" />
      <path d="M34 18 Q28 22 24 34 Q32 26 34 18Z" />
    </svg>
  )
}

function MarigoldSmall() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#D4A017" strokeWidth="1.5">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        const x = 24 + 14 * Math.cos(rad)
        const y = 24 + 14 * Math.sin(rad)
        return <circle key={i} cx={x} cy={y} r="5" />
      })}
      <circle cx="24" cy="24" r="6" fill="#D4A017" opacity="0.3" />
    </svg>
  )
}

function FishSmall() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#D4A017" strokeWidth="1.5">
      <path d="M8 24 Q18 12 36 24 Q18 36 8 24Z" />
      <path d="M36 24 L44 18 L44 30Z" />
      <circle cx="16" cy="22" r="1.5" fill="#D4A017" />
      <path d="M22 20 Q26 24 22 28" strokeWidth="1" opacity="0.5" />
    </svg>
  )
}

function ConchSmall() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#D4A017" strokeWidth="1.5">
      <path d="M24 6 Q34 12 36 24 Q34 34 28 40 Q22 42 20 38 Q16 32 18 24 Q20 14 24 6Z" />
      <path d="M22 16 Q26 18 28 24" strokeWidth="1" opacity="0.5" />
      <path d="M20 24 Q24 26 26 30" strokeWidth="1" opacity="0.5" />
    </svg>
  )
}

function LampSmall() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#D4A017" strokeWidth="1.5">
      <ellipse cx="24" cy="36" rx="10" ry="4" />
      <path d="M16 36 Q16 28 20 24 Q24 18 24 14" />
      <path d="M32 36 Q32 28 28 24 Q24 18 24 14" />
      <path d="M24 14 Q22 8 24 4 Q26 8 24 14Z" fill="#E87722" opacity="0.6" />
      <line x1="24" y1="36" x2="24" y2="42" strokeWidth="2" />
      <ellipse cx="24" cy="44" rx="6" ry="2" />
    </svg>
  )
}

const iconMap = {
  lotus: LotusSmall,
  marigold: MarigoldSmall,
  fish: FishSmall,
  conch: ConchSmall,
  lamp: LampSmall,
}

const ceremonies = [
  {
    bengali: 'আশীর্বাদ',
    english: 'Ashirbad',
    desc: 'Blessing ceremony — seeking divine grace and elder blessings for the couple.',
    icon: 'lotus',
    side: 'left',
    date: '21st June 2026',
  },
  {
    bengali: 'মেহেদি',
    english: 'Mehendi',
    desc: 'Mehendi glows brightest when it holds two hearts.',
    icon: 'lamp',
    side: 'right',
    date: '11th July 2026',
  },
  {
    bengali: 'গায়ে হলুদ',
    english: 'Gaye Holud',
    desc: 'Turmeric ceremony — anointing the bride and groom with haldi paste.',
    icon: 'marigold',
    side: 'left',
    date: '12th July 2026',
  },
  {
    bengali: 'বিয়ে',
    english: 'Shaat Paak',
    desc: 'The sacred wedding ritual — seven rounds around the holy fire.',
    icon: 'conch',
    side: 'right',
    date: '12 July 2026',
  },
  {
    bengali: 'অনুষ্ঠান',
    english: 'Reception',
    desc: 'Grand celebration — music, dance, and a feast of Bengali delicacies.',
    icon: 'fish',
    side: 'left',
    date: '15th July 2026',
  },
]

function InteractiveCard({ ceremony, Icon }) {
  const [isMehendiActive, setIsMehendiActive] = useState(false)
  const [blessings, setBlessings] = useState([])
  const [splats, setSplats] = useState([])
  const [spinCount, setSpinCount] = useState(0)
  const [confetti, setConfetti] = useState([])
  const canvasRef = useRef(null)
  const isDrawingRef = useRef(false)
  const lastPosRef = useRef({ x: 0, y: 0 })
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  // 1. Ashirbad: Gold blessings falling down
  useEffect(() => {
    if (blessings.length === 0) return
    let animId
    const update = () => {
      setBlessings((prev) =>
        prev
          .map((b) => ({
            ...b,
            y: b.y + b.speedY,
            x: b.x + b.speedX,
            opacity: b.opacity - 0.015,
          }))
          .filter((b) => b.opacity > 0)
      )
      animId = requestAnimationFrame(update)
    }
    animId = requestAnimationFrame(update)
    return () => cancelAnimationFrame(animId)
  }, [blessings])

  // 5. Reception: Party confetti gravity loops
  useEffect(() => {
    if (confetti.length === 0) return
    let animId
    const update = () => {
      setConfetti((prev) =>
        prev
          .map((c) => ({
            ...c,
            x: c.x + c.vx,
            y: c.y + c.vy,
            vy: c.vy + 0.15, // gravity effect
            rotation: c.rotation + c.rotationSpeed,
            opacity: c.opacity - 0.018,
          }))
          .filter((c) => c.opacity > 0 && c.y < 500)
      )
      animId = requestAnimationFrame(update)
    }
    animId = requestAnimationFrame(update)
    return () => cancelAnimationFrame(animId)
  }, [confetti])

  // 2. Mehendi: Canvas sizing
  useEffect(() => {
    if (isMehendiActive && canvasRef.current) {
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.strokeStyle = '#8A3324' // Henna terracotta red
      ctx.lineWidth = 3
    }
  }, [isMehendiActive])

  // Click handler
  const handleCardClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const clickY = e.clientY - rect.top

    if (ceremony.english === 'Ashirbad') {
      const newBlessings = Array.from({ length: 25 }).map((_, i) => ({
        id: Math.random() + i,
        x: Math.random() * 100,
        y: -10,
        size: 3 + Math.random() * 5,
        speedY: 1.5 + Math.random() * 2.5,
        speedX: -0.5 + Math.random() * 1,
        color: Math.random() > 0.5 ? '#D4A017' : '#FAF7F0',
        opacity: 1,
      }))
      setBlessings((prev) => [...prev, ...newBlessings])
    } else if (ceremony.english === 'Gaye Holud') {
      const newSplat = {
        id: Math.random(),
        x: clickX,
        y: clickY,
        rotation: Math.random() * 360,
      }
      setSplats((prev) => [...prev, newSplat])
    } else if (ceremony.english === 'Shaat Paak') {
      setSpinCount((prev) => prev + 1)
      // also spawn rose petals
      const newPetals = Array.from({ length: 15 }).map((_, i) => ({
        id: Math.random() + i,
        x: clickX || 150,
        y: clickY || 100,
        vx: -3 + Math.random() * 6,
        vy: -4 - Math.random() * 4,
        color: '#B5002A', // Sindoor red petals
        text: '✿',
        size: 14 + Math.random() * 8,
        rotation: Math.random() * 360,
        rotationSpeed: -6 + Math.random() * 12,
        opacity: 1,
      }))
      setConfetti((prev) => [...prev, ...newPetals])
    } else if (ceremony.english === 'Reception') {
      const confettiColors = ['#E87722', '#D4A017', '#B5002A', '#2d5a3d', '#3b82f6', '#ec4899']
      const musicalNotes = ['♫', '♪', '♬', '♩']
      const newConfetti = Array.from({ length: 25 }).map((_, i) => {
        const isNote = Math.random() > 0.6
        return {
          id: Math.random() + i,
          x: clickX,
          y: clickY,
          vx: -4 + Math.random() * 8,
          vy: -6 - Math.random() * 5,
          color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
          text: isNote ? musicalNotes[Math.floor(Math.random() * musicalNotes.length)] : null,
          size: isNote ? 16 + Math.random() * 8 : 5 + Math.random() * 6,
          rotation: Math.random() * 360,
          rotationSpeed: -10 + Math.random() * 20,
          opacity: 1,
        }
      })
      setConfetti((prev) => [...prev, ...newConfetti])

      // Handle Audio Playback
      if (!audioRef.current) {
        audioRef.current = new Audio('/images/wedding.mp3')
        audioRef.current.loop = true
      }

      if (audioRef.current.paused) {
        audioRef.current.play()
          .then(() => setIsMusicPlaying(true))
          .catch((err) => console.log('Audio playback blocked or error:', err))
      } else {
        audioRef.current.pause()
        setIsMusicPlaying(false)
      }
    }
  }

  // Mehendi Touch/Mouse Coords Helper
  const getCanvasCoords = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    
    // Support Touch Events
    if (e.touches && e.touches.length > 0) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      }
    }
    
    // Support Mouse Events
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    }
  }

  const handleDrawStart = (e) => {
    e.stopPropagation()
    const coords = getCanvasCoords(e)
    if (!coords) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.beginPath()
    ctx.moveTo(coords.x, coords.y)
    isDrawingRef.current = true
    lastPosRef.current = coords
  }

  const handleDrawMove = (e) => {
    e.stopPropagation()
    if (!isDrawingRef.current) return
    const coords = getCanvasCoords(e)
    if (!coords) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.lineTo(coords.x, coords.y)
    ctx.stroke()
    lastPosRef.current = coords
  }

  const handleDrawEnd = (e) => {
    if (e) e.stopPropagation()
    isDrawingRef.current = false
  }

  const clearCanvas = (e) => {
    e.stopPropagation()
    const canvas = canvasRef.current
    if (canvas) {
      const ctx = canvas.getContext('2d')
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
  }

  return (
    <motion.div
      className="bg-shankha border-l-4 border-turmeric p-6 md:p-8 shadow-xl relative overflow-hidden rounded-sm cursor-pointer select-none"
      onClick={handleCardClick}
      animate={{ rotateY: spinCount * 2520 }}
      transition={{ duration: 4.5, ease: 'easeInOut' }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      {/* Background card corners and subtle decorative overlays */}
      <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-turmeric/35 pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-turmeric/35 pointer-events-none" />

      {/* Ashirbad Blessings Sparkles */}
      {blessings.map((b) => (
        <div
          key={b.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            backgroundColor: b.color,
            opacity: b.opacity,
            boxShadow: b.color === '#D4A017' ? '0 0 5px #D4A017' : 'none',
            zIndex: 30,
          }}
        />
      ))}

      {/* Gaye Holud Haldi Splats */}
      {splats.map((s) => (
        <motion.div
          key={s.id}
          className="absolute pointer-events-none"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.85 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          style={{
            left: s.x,
            top: s.y,
            x: '-50%',
            y: '-50%',
            rotate: s.rotation,
            zIndex: 30,
          }}
        >
          <svg width="45" height="45" viewBox="0 0 40 40" fill="#D4A017">
            <path d="M20 5 C24 7, 28 4, 30 10 C32 16, 38 18, 35 24 C32 30, 31 36, 25 35 C19 34, 14 38, 10 33 C6 28, 4 22, 7 17 C10 12, 16 3, 20 5 Z" />
            <circle cx="5" cy="8" r="2.5" />
            <circle cx="34" cy="7" r="2" />
            <circle cx="32" cy="32" r="3" />
            <circle cx="8" cy="30" r="1.5" />
          </svg>
        </motion.div>
      ))}

      {/* Confetti & Rose Petals */}
      {confetti.map((c) => (
        <div
          key={c.id}
          className="absolute pointer-events-none flex items-center justify-center font-bold"
          style={{
            left: c.x,
            top: c.y,
            color: c.color,
            backgroundColor: c.text ? 'transparent' : c.color,
            width: c.text ? 'auto' : `${c.size}px`,
            height: c.text ? 'auto' : `${c.size}px`,
            borderRadius: c.text ? '0' : '50%',
            transform: `rotate(${c.rotation}deg)`,
            opacity: c.opacity,
            fontSize: c.text ? `${c.size}px` : 'auto',
            zIndex: 30,
          }}
        >
          {c.text}
        </div>
      ))}

      <div className="relative z-10">
        {/* Header Block */}
        <div className="flex items-start gap-4 mb-4">
          <div className="shrink-0 text-turmeric">
            <Icon />
          </div>
          <div>
            <h3 className="font-bengali text-3xl md:text-4xl text-sindoor leading-tight">
              {ceremony.bengali}
            </h3>
            <p className="font-playfair text-lg md:text-xl text-night mt-1">
              {ceremony.english}
            </p>
          </div>
        </div>

        {/* Dynamic Card Content / Drawing Surface */}
        {!isMehendiActive ? (
          <>
            <p className="font-garamond text-night/70 text-base md:text-lg leading-relaxed mb-4">
              {ceremony.desc}
            </p>
            
            <div className="flex justify-between items-center mt-6">
              <span className="font-cormorant text-turmeric tracking-widest text-sm uppercase">
                {ceremony.date}
              </span>
              
              {/* Interactive buttons or helper hints */}
              {ceremony.english === 'Mehendi' ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsMehendiActive(true)
                  }}
                  className="bg-turmeric text-shankha font-garamond px-4 py-1.5 text-xs uppercase tracking-wider rounded-sm hover:bg-sindoor transition-colors z-20"
                >
                  Draw Henna
                </button>
              ) : (
                <span className="font-cormorant text-turmeric/50 text-[10px] uppercase tracking-wider">
                  {ceremony.english === 'Ashirbad' && 'Tap to Bless'}
                  {ceremony.english === 'Gaye Holud' && 'Tap to Splat Haldi'}
                  {ceremony.english === 'Shaat Paak' && 'Tap to Spin (7 times)'}
                  {ceremony.english === 'Reception' && (
                    <span className="flex items-center gap-1.5 justify-end">
                      {isMusicPlaying && (
                        <span className="flex gap-0.5 items-end h-3">
                          {[0, 1, 2, 3].map((bar) => (
                            <motion.span
                              key={bar}
                              className="w-0.5 bg-turmeric/60 rounded-full"
                              animate={{ height: [3, 12, 3] }}
                              transition={{
                                duration: 0.5 + bar * 0.1,
                                repeat: Infinity,
                                ease: 'easeInOut',
                                delay: bar * 0.1,
                              }}
                            />
                          ))}
                        </span>
                      )}
                      <span>{isMusicPlaying ? 'Tap to Pause' : 'Tap for Music'}</span>
                    </span>
                  )}
                </span>
              )}
            </div>
          </>
        ) : (
          <div className="w-full flex flex-col items-center">
            <div className="w-full flex justify-between items-center mb-2 z-20">
              <span className="font-garamond text-sindoor font-bold text-xs uppercase tracking-wider">
                Henna Canvas
              </span>
              <div className="flex gap-3">
                <button
                  onClick={clearCanvas}
                  className="text-night/50 font-garamond text-xs uppercase hover:text-sindoor"
                >
                  Clear
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsMehendiActive(false)
                  }}
                  className="text-sindoor font-garamond text-xs uppercase font-bold"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Draw Box */}
            <div className="w-full h-32 md:h-40 bg-ivory/80 border border-turmeric/20 relative rounded-sm overflow-hidden z-20">
              <canvas
                ref={canvasRef}
                className="w-full h-full cursor-crosshair touch-none"
                onMouseDown={handleDrawStart}
                onMouseMove={handleDrawMove}
                onMouseUp={handleDrawEnd}
                onMouseLeave={handleDrawEnd}
                onTouchStart={handleDrawStart}
                onTouchMove={handleDrawMove}
                onTouchEnd={handleDrawEnd}
              />
            </div>
            <p className="font-garamond text-[10px] text-night/40 mt-2 uppercase tracking-widest text-center">
              Click &amp; drag inside to design your mehendi
            </p>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function CeremoniesTimeline({ scrollContainer }) {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    if (!sectionRef.current) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const isMobile = window.innerWidth < 768

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return
        const side = ceremonies[i].side

        const startX = isMobile ? 0 : (side === 'left' ? -100 : 100)
        const startY = isMobile ? 40 : 0

        gsap.fromTo(
          card,
          { x: startX, y: startY, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              scroller: scrollContainer || undefined,
              trigger: card,
              start: 'top 85%',
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [scrollContainer])

  return (
    <section
      id="ceremonies-timeline"
      ref={sectionRef}
      className="bg-ivory py-20 md:py-32 px-4"
      data-scroll-section
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-24">
          <p className="font-cormorant text-sindoor/60 tracking-[0.4em] text-sm uppercase mb-3">
            The Celebrations
          </p>
          <h2 className="font-playfair text-night text-4xl md:text-5xl mb-4">
            Sacred Ceremonies
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="w-16 h-px bg-turmeric/50" />
            <div className="w-2 h-2 rotate-45 bg-turmeric" />
            <div className="w-16 h-px bg-turmeric/50" />
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical center line — hidden on mobile */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-turmeric/30 -translate-x-px" />

          {ceremonies.map((ceremony, i) => {
            const Icon = iconMap[ceremony.icon]
            const isLeft = ceremony.side === 'left'

            return (
              <div
                key={ceremony.english}
                className={`relative flex flex-col md:flex-row items-center mb-12 md:mb-20 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Card container div (ref used for GSAP scroll trigger) */}
                <div
                  ref={(el) => (cardsRef.current[i] = el)}
                  className={`w-full md:w-5/12 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}
                >
                  <InteractiveCard ceremony={ceremony} Icon={Icon} />
                </div>

                {/* Center dot — hidden on mobile */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-turmeric border-4 border-ivory z-10" />

                {/* Spacer for opposite side */}
                <div className="hidden md:block w-5/12" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
