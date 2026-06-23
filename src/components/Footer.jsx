export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative bg-night border-t border-turmeric/30 py-12 text-center"
      data-scroll-section
    >
      {/* Gold rule */}
      <hr className="border-turmeric/40 mb-8 mx-auto w-24" />

      {/* Names */}
      <p className="font-playfair text-turmeric text-xl md:text-2xl mb-2">
        With Love — Riya &amp; Abhijeet 
      </p>

      {/* Location */}
      <p className="font-garamond text-shankha/50 text-sm mb-8">
        Sapatgram, Assam
      </p>

      {/* Alpona pattern bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-8 overflow-hidden opacity-20">
        <svg
          width="100%"
          height="32"
          viewBox="0 0 200 32"
          preserveAspectRatio="none"
          className="w-full"
        >
          <defs>
            <pattern id="alponaFooter" x="0" y="0" width="40" height="32" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="16" r="8" fill="none" stroke="#D4A017" strokeWidth="0.8" />
              <path d="M20 8 Q24 12 20 16 Q16 12 20 8Z" fill="none" stroke="#D4A017" strokeWidth="0.5" />
              <path d="M20 16 Q24 20 20 24 Q16 20 20 16Z" fill="none" stroke="#D4A017" strokeWidth="0.5" />
              <path d="M12 16 Q16 12 20 16 Q16 20 12 16Z" fill="none" stroke="#D4A017" strokeWidth="0.5" />
              <path d="M20 16 Q24 12 28 16 Q24 20 20 16Z" fill="none" stroke="#D4A017" strokeWidth="0.5" />
              <circle cx="20" cy="16" r="2" fill="#D4A017" opacity="0.3" />
            </pattern>
          </defs>
          <rect width="200" height="32" fill="url(#alponaFooter)" />
        </svg>
      </div>

      {/* Copyright */}
      <p className="font-cormorant text-shankha/30 text-xs tracking-widest">
        © 2026 — শুভ বিবাহ
      </p>
      <p className="font-cormorant text-turmeric/50 text-xs tracking-wider mt-2 uppercase z-20 relative">
        Developed by{' '}
        <a
          href="https://sankar1.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-turmeric transition-colors cursor-pointer"
        >
          Sankar Das
        </a>
      </p>
    </footer>
  )
}
