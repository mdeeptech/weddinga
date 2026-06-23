import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function AlponaMandala({ className = '', animate = false, size = 500 }) {
  const svgRef = useRef(null)

  useEffect(() => {
    if (!animate || !svgRef.current) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const paths = svgRef.current.querySelectorAll('path, circle, ellipse, line')

    // Set up strokeDasharray/offset for draw animation
    paths.forEach((path) => {
      if (path.getTotalLength) {
        const length = path.getTotalLength()
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        })
      }
    })

    // Draw animation
    gsap.to(paths, {
      strokeDashoffset: 0,
      stagger: 0.04,
      duration: 2,
      ease: 'power2.out',
      onComplete: () => {
        // After draw, start slow continuous rotation
        gsap.to(svgRef.current, {
          rotation: 360,
          duration: 120,
          repeat: -1,
          ease: 'none',
          transformOrigin: 'center center',
        })
      },
    })

    return () => {
      gsap.killTweensOf(paths)
      gsap.killTweensOf(svgRef.current)
    }
  }, [animate])

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 500 500"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* Outer border circle */}
      <circle cx="250" cy="250" r="240" strokeWidth="2" />
      <circle cx="250" cy="250" r="235" strokeWidth="0.5" />

      {/* Outer ring of dots */}
      {Array.from({ length: 36 }).map((_, i) => {
        const angle = (i * 10 * Math.PI) / 180
        const x = 250 + 220 * Math.cos(angle)
        const y = 250 + 220 * Math.sin(angle)
        return <circle key={`od-${i}`} cx={x} cy={y} r="2" fill="currentColor" stroke="none" />
      })}

      {/* Outer lotus petals (16 petals) */}
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 22.5 * Math.PI) / 180
        const cx = 250 + 190 * Math.cos(angle)
        const cy = 250 + 190 * Math.sin(angle)
        const x1 = 250 + 160 * Math.cos(angle - 0.15)
        const y1 = 250 + 160 * Math.sin(angle - 0.15)
        const x2 = 250 + 160 * Math.cos(angle + 0.15)
        const y2 = 250 + 160 * Math.sin(angle + 0.15)
        return (
          <path
            key={`op-${i}`}
            d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
            strokeWidth="1.5"
          />
        )
      })}

      {/* Middle decorative circle */}
      <circle cx="250" cy="250" r="155" strokeWidth="1" />
      <circle cx="250" cy="250" r="150" strokeWidth="0.5" strokeDasharray="4 4" />

      {/* Middle ring of dots */}
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 15 * Math.PI) / 180
        const x = 250 + 140 * Math.cos(angle)
        const y = 250 + 140 * Math.sin(angle)
        return <circle key={`md-${i}`} cx={x} cy={y} r="1.5" fill="currentColor" stroke="none" />
      })}

      {/* Inner lotus petals (12 petals) */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        const tipX = 250 + 125 * Math.cos(angle)
        const tipY = 250 + 125 * Math.sin(angle)
        const base1X = 250 + 80 * Math.cos(angle - 0.25)
        const base1Y = 250 + 80 * Math.sin(angle - 0.25)
        const base2X = 250 + 80 * Math.cos(angle + 0.25)
        const base2Y = 250 + 80 * Math.sin(angle + 0.25)
        const cp1X = 250 + 110 * Math.cos(angle - 0.12)
        const cp1Y = 250 + 110 * Math.sin(angle - 0.12)
        const cp2X = 250 + 110 * Math.cos(angle + 0.12)
        const cp2Y = 250 + 110 * Math.sin(angle + 0.12)
        return (
          <path
            key={`ip-${i}`}
            d={`M ${base1X} ${base1Y} Q ${cp1X} ${cp1Y} ${tipX} ${tipY} Q ${cp2X} ${cp2Y} ${base2X} ${base2Y}`}
            strokeWidth="1.2"
          />
        )
      })}

      {/* Inner decorative circle */}
      <circle cx="250" cy="250" r="75" strokeWidth="1" />

      {/* Inner ring of small diamonds */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        const cx2 = 250 + 65 * Math.cos(angle)
        const cy2 = 250 + 65 * Math.sin(angle)
        const size2 = 5
        return (
          <path
            key={`id-${i}`}
            d={`M ${cx2} ${cy2 - size2} L ${cx2 + size2} ${cy2} L ${cx2} ${cy2 + size2} L ${cx2 - size2} ${cy2} Z`}
            strokeWidth="1"
          />
        )
      })}

      {/* Innermost lotus (8 petals) */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180
        const tipX = 250 + 50 * Math.cos(angle)
        const tipY = 250 + 50 * Math.sin(angle)
        const base1X = 250 + 18 * Math.cos(angle - 0.4)
        const base1Y = 250 + 18 * Math.sin(angle - 0.4)
        const base2X = 250 + 18 * Math.cos(angle + 0.4)
        const base2Y = 250 + 18 * Math.sin(angle + 0.4)
        return (
          <path
            key={`cp-${i}`}
            d={`M ${base1X} ${base1Y} Q ${250 + 40 * Math.cos(angle)} ${250 + 40 * Math.sin(angle)} ${tipX} ${tipY} Q ${250 + 40 * Math.cos(angle)} ${250 + 40 * Math.sin(angle)} ${base2X} ${base2Y}`}
            strokeWidth="1.5"
          />
        )
      })}

      {/* Center circle */}
      <circle cx="250" cy="250" r="12" strokeWidth="2" />
      <circle cx="250" cy="250" r="5" fill="currentColor" stroke="none" />
    </svg>
  )
}
