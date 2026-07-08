import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function IntroVideo({ scrollContainer }) {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const [playBlocked, setPlayBlocked] = useState(false)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            scroller: scrollContainer || null,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      const handlePlay = () => {
        const playPromise = videoRef.current.play()
        if (playPromise !== undefined) {
          playPromise.catch((error) => {
            if (error.name === 'NotAllowedError') {
              setPlayBlocked(true)
            }
          })
        }
      }

      if (videoRef.current) {
        ScrollTrigger.create({
          trigger: containerRef.current,
          scroller: scrollContainer || null,
          start: 'top 80%',
          end: 'bottom 20%',
          onEnter: handlePlay,
          onLeave: () => videoRef.current.pause(),
          onEnterBack: handlePlay,
          onLeaveBack: () => videoRef.current.pause(),
        })
      }
    })

    return () => ctx.revert()
  }, [scrollContainer])

  return (
    <section
      ref={containerRef}
      data-scroll-section
      className="relative w-full py-20 px-4 md:px-10 bg-ivory flex flex-col items-center justify-center"
    >
      <div className="max-w-4xl w-full text-center mb-10">
        <h2 className="text-4xl md:text-6xl font-cormorant text-night mb-4">
          Our Journey
        </h2>
        <div className="w-20 h-[1px] bg-gold mx-auto mb-6"></div>
        <p className="font-montserrat text-night/70 text-sm md:text-base max-w-2xl mx-auto">
          A glimpse into the magical moments that brought us here.
        </p>
      </div>

      <div className="w-full max-w-sm md:max-w-md aspect-[9/16] bg-night/10 rounded-2xl overflow-hidden shadow-2xl relative group">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          controls
          loop
          playsInline
          poster="https://res.cloudinary.com/olb5iope/image/upload/v1783485570/Screenshot_2026-07-08_100856_t4jdnj.png"
        >
          <source src="https://res.cloudinary.com/olb5iope/video/upload/v1783484052/introvideo_wr8mmr.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {playBlocked && (
          <div className="absolute inset-0 bg-night/40 flex items-center justify-center backdrop-blur-sm z-10 rounded-2xl">
            <button 
              onClick={() => {
                videoRef.current.play()
                setPlayBlocked(false)
              }}
              className="bg-gold text-ivory px-6 py-3 rounded-full font-montserrat text-sm tracking-wide shadow-xl flex items-center gap-2 hover:bg-gold/90 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              Tap to Play
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
