import { motion } from 'framer-motion'

const preloaderVariants = {
  initial: { clipPath: 'circle(0% at 50% 50%)' },
  animate: {
    clipPath: 'circle(150% at 50% 50%)',
    transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.5, delay: 0.2 },
  },
}

const letterVariants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
}

const containerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.5,
    },
  },
}

export default function Preloader() {
  const text = 'শুভ বিবাহ'
  const letters = text.split('')

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-night"
      variants={preloaderVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Decorative corner elements */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-turmeric/30" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-turmeric/30" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-turmeric/30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-turmeric/30" />

      <div className="text-center">
        <motion.div
          className="flex justify-center items-center flex-wrap"
          variants={containerVariants}
          initial="initial"
          animate="animate"
        >
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              variants={letterVariants}
              className="font-bengali text-sindoor inline-block"
              style={{ fontSize: 'clamp(3rem, 18vw, 12rem)' }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          className="font-cormorant text-turmeric/60 tracking-[0.5em] text-sm uppercase mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          A Sacred Union
        </motion.p>
      </div>
    </motion.div>
  )
}
