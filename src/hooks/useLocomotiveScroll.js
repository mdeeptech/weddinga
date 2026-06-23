import { useEffect, useRef, useState } from 'react'
import LocomotiveScroll from 'locomotive-scroll'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'

gsap.registerPlugin(ScrollTrigger)

export default function useLocomotiveScroll() {
  const scrollRef = useRef(null)
  const locoRef = useRef(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    let locoScroll = null
    let resizeObserver = null

    // Delay init to ensure DOM is painted and ref is populated
    const timer = setTimeout(() => {
      if (!scrollRef.current) return

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      // Only treat it as mobile/no-smooth-scroll if screen width is small (tablet/phone)
      // to avoid touchscreen laptops getting flagged as mobile.
      const isMobile = window.innerWidth < 1024

      if (isMobile) {
        setIsReady(true)
        return
      }

      try {
        locoScroll = new LocomotiveScroll({
          el: scrollRef.current,
          smooth: !prefersReducedMotion,
          multiplier: 0.9,
          lerp: 0.06,
          tablet: { smooth: false },
          smartphone: { smooth: false },
        })

        locoRef.current = locoScroll

        // Proxy Locomotive into GSAP ScrollTrigger
        locoScroll.on('scroll', ScrollTrigger.update)

        ScrollTrigger.scrollerProxy(scrollRef.current, {
          scrollTop(value) {
            return arguments.length
              ? locoScroll.scrollTo(value, { duration: 0, disableLerp: true })
              : locoScroll.scroll.instance.scroll.y
          },
          getBoundingClientRect() {
            return {
              top: 0,
              left: 0,
              width: window.innerWidth,
              height: window.innerHeight,
            }
          },
          pinType: scrollRef.current.style.transform ? 'transform' : 'fixed',
        })

        ScrollTrigger.addEventListener('refresh', () => locoScroll.update())

        // Set up ResizeObserver to handle any layout shifts, images loading, or preloader exit
        if (typeof ResizeObserver !== 'undefined') {
          resizeObserver = new ResizeObserver(() => {
            locoScroll.update()
            ScrollTrigger.refresh()
          })
          resizeObserver.observe(scrollRef.current)
        }

        // Delay refresh to ensure all sections are rendered
        setTimeout(() => {
          ScrollTrigger.refresh()
          setIsReady(true)
        }, 300)
      } catch (err) {
        console.warn('Locomotive Scroll init failed, falling back to native scroll:', err)
        setIsReady(true)
      }
    }, 100)

    return () => {
      clearTimeout(timer)
      if (resizeObserver) {
        resizeObserver.disconnect()
      }
      if (locoScroll) {
        locoScroll.destroy()
        locoRef.current = null
      }
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [])

  return { scrollRef, locoRef, isReady }
}

