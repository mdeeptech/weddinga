import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* 7 SVG motif panels */
function AlponaPanel() {
  return (
    <div className="bg-turmeric p-6 flex items-center justify-center aspect-square">
      <svg viewBox="0 0 120 120" fill="none" stroke="#FDF6E3" strokeWidth="1.5" className="w-full h-full">
        <circle cx="60" cy="60" r="50" />
        <circle cx="60" cy="60" r="35" strokeDasharray="4 3" />
        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const rad = (angle * Math.PI) / 180
          const x = 60 + 40 * Math.cos(rad)
          const y = 60 + 40 * Math.sin(rad)
          return <circle key={i} cx={x} cy={y} r="8" />
        })}
        <circle cx="60" cy="60" r="12" fill="#FDF6E3" opacity="0.2" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
          const rad = (angle * Math.PI) / 180
          return (
            <line
              key={`l-${i}`}
              x1={60 + 15 * Math.cos(rad)}
              y1={60 + 15 * Math.sin(rad)}
              x2={60 + 30 * Math.cos(rad)}
              y2={60 + 30 * Math.sin(rad)}
            />
          )
        })}
      </svg>
    </div>
  )
}

function PandalPanel() {
  return (
    <div className="bg-night p-6 flex items-center justify-center aspect-[3/4]">
      <svg viewBox="0 0 120 160" fill="none" className="w-full h-full">
        {/* Sky with stars */}
        {[
          [20, 20],
          [50, 12],
          [90, 25],
          [75, 45],
          [30, 40],
          [100, 15],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="1" fill="#FAF7F0" opacity="0.6" />
        ))}
        {/* Pandal arch */}
        <path d="M20 140 L20 60 Q60 10 100 60 L100 140" stroke="#D4A017" strokeWidth="2" />
        <path d="M30 140 L30 70 Q60 25 90 70 L90 140" stroke="#D4A017" strokeWidth="1" opacity="0.5" />
        {/* Columns */}
        <line x1="20" y1="140" x2="20" y2="60" stroke="#D4A017" strokeWidth="2" />
        <line x1="100" y1="140" x2="100" y2="60" stroke="#D4A017" strokeWidth="2" />
        {/* Decorative top */}
        <path d="M60 18 L55 28 L65 28Z" fill="#E87722" opacity="0.6" />
        {/* Ground */}
        <line x1="10" y1="140" x2="110" y2="140" stroke="#D4A017" strokeWidth="1" opacity="0.4" />
      </svg>
    </div>
  )
}

function BambooPanel() {
  return (
    <div className="bg-[#2d5a3d] p-6 flex items-center justify-center aspect-[2/3]">
      <svg viewBox="0 0 120 180" fill="none" stroke="#8BC34A" strokeWidth="1.5" className="w-full h-full" opacity="0.8">
        {[25, 50, 75, 95].map((x, i) => (
          <g key={i}>
            <line x1={x} y1="10" x2={x} y2="170" strokeWidth="2" />
            {[40, 70, 100, 130].map((y, j) => (
              <line key={j} x1={x - 3} y1={y} x2={x + 3} y2={y} strokeWidth="1" />
            ))}
            {[50, 90, 130].map((y, j) => (
              <path
                key={`leaf-${j}`}
                d={`M${x} ${y} Q${x + (j % 2 === 0 ? 20 : -20)} ${y - 10} ${x + (j % 2 === 0 ? 25 : -25)} ${y - 15}`}
                strokeWidth="1"
                opacity="0.6"
              />
            ))}
          </g>
        ))}
      </svg>
    </div>
  )
}

function GarlandPanel() {
  return (
    <div className="bg-ivory p-6 flex items-center justify-center aspect-square">
      <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
        {/* Curved garland string */}
        <path d="M10 30 Q30 50 60 45 Q90 40 110 60" stroke="#D4A017" strokeWidth="1" />
        <path d="M10 60 Q30 80 60 75 Q90 70 110 90" stroke="#D4A017" strokeWidth="1" />
        {/* Marigold flowers */}
        {[
          [20, 38],
          [40, 47],
          [60, 45],
          [80, 42],
          [100, 55],
          [20, 68],
          [40, 77],
          [60, 75],
          [80, 72],
          [100, 85],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="7" fill="#E87722" opacity="0.7" />
            <circle cx={cx} cy={cy} r="4" fill="#D4A017" opacity="0.8" />
            <circle cx={cx} cy={cy} r="2" fill="#FDF6E3" />
          </g>
        ))}
      </svg>
    </div>
  )
}

function DiyaPanel() {
  const flameRef = useRef(null)

  useEffect(() => {
    if (!flameRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    gsap.to(flameRef.current, {
      scaleY: 1.15,
      scaleX: 0.9,
      duration: 0.3,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      transformOrigin: 'bottom center',
    })

    return () => gsap.killTweensOf(flameRef.current)
  }, [])

  return (
    <div className="bg-night p-6 flex items-center justify-center aspect-square">
      <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
        {/* Diya base */}
        <ellipse cx="60" cy="88" rx="28" ry="8" stroke="#D4A017" strokeWidth="1.5" fill="#D4A017" opacity="0.2" />
        <path d="M35 88 Q35 72 45 68 Q60 62 75 68 Q85 72 85 88" stroke="#D4A017" strokeWidth="1.5" fill="#B5002A" opacity="0.15" />
        {/* Wick */}
        <line x1="60" y1="68" x2="60" y2="55" stroke="#D4A017" strokeWidth="1" />
        {/* Flame */}
        <g ref={flameRef}>
          <path d="M60 55 Q55 40 60 28 Q65 40 60 55Z" fill="#E87722" opacity="0.8" />
          <path d="M60 52 Q57 43 60 34 Q63 43 60 52Z" fill="#D4A017" opacity="0.9" />
          <path d="M60 48 Q59 43 60 38 Q61 43 60 48Z" fill="#FDF6E3" opacity="0.8" />
        </g>
        {/* Glow */}
        <circle cx="60" cy="45" r="18" fill="#E87722" opacity="0.08" />
        {/* Pedestal */}
        <line x1="60" y1="96" x2="60" y2="108" stroke="#D4A017" strokeWidth="2" />
        <ellipse cx="60" cy="110" rx="14" ry="4" stroke="#D4A017" strokeWidth="1" />
      </svg>
    </div>
  )
}

function ShankhaPanel() {
  return (
    <div className="bg-sindoor p-6 flex items-center justify-center aspect-[3/4]">
      <svg viewBox="0 0 120 160" fill="none" stroke="#FDF6E3" strokeWidth="1.5" className="w-full h-full">
        <path d="M60 20 Q80 35 85 60 Q82 90 70 115 Q62 125 55 118 Q45 100 48 70 Q50 40 60 20Z" strokeWidth="2" />
        <path d="M55 40 Q65 48 68 60" strokeWidth="1" opacity="0.5" />
        <path d="M52 60 Q62 65 65 78" strokeWidth="1" opacity="0.5" />
        <path d="M50 80 Q58 84 62 95" strokeWidth="1" opacity="0.5" />
        <ellipse cx="60" cy="130" rx="18" ry="6" />
        <circle cx="60" cy="15" r="3" fill="#FDF6E3" opacity="0.3" />
      </svg>
    </div>
  )
}

function KolshiPanel() {
  return (
    <div className="bg-[#C2703E] p-6 flex items-center justify-center aspect-square">
      <svg viewBox="0 0 120 120" fill="none" stroke="#FDF6E3" strokeWidth="1.5" className="w-full h-full">
        {/* Pot body */}
        <path d="M40 90 Q35 70 38 55 Q42 40 60 38 Q78 40 82 55 Q85 70 80 90Z" strokeWidth="2" />
        {/* Rim */}
        <ellipse cx="60" cy="38" rx="16" ry="5" />
        {/* Base */}
        <ellipse cx="60" cy="92" rx="20" ry="5" />
        {/* Neck */}
        <path d="M48 38 Q48 30 52 25 Q56 22 60 22 Q64 22 68 25 Q72 30 72 38" />
        {/* Mango leaves */}
        <path d="M54 22 Q45 10 40 5" strokeWidth="1" opacity="0.6" />
        <path d="M60 20 Q60 8 60 3" strokeWidth="1" opacity="0.6" />
        <path d="M66 22 Q75 10 80 5" strokeWidth="1" opacity="0.6" />
        {/* Decorative band */}
        <path d="M42 60 Q60 55 78 60" strokeWidth="1" strokeDasharray="3 2" opacity="0.5" />
        <path d="M40 75 Q60 70 80 75" strokeWidth="1" strokeDasharray="3 2" opacity="0.5" />
      </svg>
    </div>
  )
}

const panels = [
  { id: 'alpona', Component: AlponaPanel },
  { id: 'pandal', Component: PandalPanel },
  { id: 'bamboo', Component: BambooPanel },
  { id: 'garland', Component: GarlandPanel },
  { id: 'diya', Component: DiyaPanel },
  { id: 'shankha', Component: ShankhaPanel },
  { id: 'kolshi', Component: KolshiPanel },
]

export default function MoodBoard({ scrollContainer }) {
  const sectionRef = useRef(null)
  const itemRefs = useRef([])

  useEffect(() => {
    if (!sectionRef.current) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      itemRefs.current.forEach((item) => {
        if (!item) return

        gsap.fromTo(
          item,
          { scale: 0.8, opacity: 0, y: 40 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: 'expo.out',
            scrollTrigger: {
              scroller: scrollContainer || undefined,
              trigger: item,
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
      id="mood-board"
      ref={sectionRef}
      className="relative bg-ivory py-20 md:py-32 px-4"
      data-scroll-section
    >
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px',
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-cormorant text-sindoor/60 tracking-[0.4em] text-sm uppercase mb-3">
            Aesthetic
          </p>
          <h2 className="font-playfair text-night text-4xl md:text-5xl mb-4">
            Bengal in Every Detail
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="w-16 h-px bg-turmeric/50" />
            <div className="w-2 h-2 rotate-45 bg-turmeric" />
            <div className="w-16 h-px bg-turmeric/50" />
          </div>
        </div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          {panels.map((panel, i) => (
            <motion.div
              key={panel.id}
              ref={(el) => (itemRefs.current[i] = el)}
              className="mb-4 break-inside-avoid rounded-sm overflow-hidden shadow-lg ring-1 ring-turmeric/10"
              whileHover={{
                scale: 1.03,
                boxShadow: '0 20px 60px rgba(212,160,23,0.3)',
              }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <panel.Component />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
