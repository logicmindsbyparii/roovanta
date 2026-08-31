import { useState, useEffect } from 'react'
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion'
import { RollingText } from '../effects/Typography'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  // Advanced Scroll State for fluid glass effect
  const [hidden, setHidden] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious()
    
    if (latest > 20) {
      setIsScrolled(true)
    } else {
      setIsScrolled(false)
    }

    if (latest > previous && latest > 150) {
      setHidden(true)
    } else {
      setHidden(false)
    }
  })

  const colors = {
    primary: '#0D2B3E',
    secondary: '#E8651A',
    muted: '#5C7A8C',
    white: '#FFFFFF',
    dark: '#060608',
  }

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#expertise' },
    { name: 'Projects', href: '#projects' },
  ]

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  const pillBg = isScrolled ? 'rgba(255, 255, 255, 0.85)' : 'rgba(13, 43, 62, 0.8)'
  const pillText = isScrolled ? '#0D2B3E' : '#FFFFFF'
  const pillBorder = isScrolled ? 'rgba(13, 43, 62, 0.08)' : 'rgba(255, 255, 255, 0.1)'

  return (
    <>
      <motion.nav 
        variants={{
          visible: { y: 0, scale: 1 },
          hidden: { y: "200%", scale: 0.95 }
        }}
        initial="visible"
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} 
        className="fixed bottom-6 md:bottom-10 left-0 right-0 z-50 flex justify-center pointer-events-none"
      >
        {/* Floating Pill */}
        <div 
          className="flex items-center gap-3 sm:gap-6 md:gap-12 px-4 sm:px-6 py-3 md:py-5 rounded-full pointer-events-auto transition-all duration-500 shadow-2xl"
          style={{
            backgroundColor: pillBg,
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: `1px solid ${pillBorder}`,
            color: pillText,
          }}
        >
          {/* Logo */}
          <a 
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="text-base md:text-xl font-black tracking-tight flex items-baseline whitespace-nowrap"
          >
            Roovanta
            <span 
              className="inline-block w-1.5 h-1.5 rounded-full ml-1"
              style={{ backgroundColor: colors.secondary }}
            />
          </a>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-[12px] uppercase tracking-[0.15em] font-bold opacity-80 hover:opacity-100 transition-opacity whitespace-nowrap"
              >
                <RollingText text={link.name} />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {/* CTA Button */}
            <a 
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="hidden md:flex relative px-6 py-2.5 rounded-full text-[11px] uppercase tracking-widest font-bold overflow-hidden transition-all duration-500 items-center justify-center group"
              style={{ 
                backgroundColor: isScrolled ? colors.primary : colors.white,
                color: isScrolled ? colors.white : colors.primary,
              }}
            >
              <div 
                className="absolute inset-0 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 origin-bottom"
                style={{ 
                  backgroundColor: colors.secondary, 
                  transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" 
                }}
              />
              <div className="relative z-10 text-current group-hover:text-white transition-colors">
                Contact
              </div>
            </a>

            {/* Mobile / Main Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative w-10 h-10 flex items-center justify-center rounded-full overflow-hidden transition-colors"
              style={{
                backgroundColor: isMenuOpen ? colors.secondary : 'transparent',
              }}
              aria-label="Menu"
            >
              <div className="relative w-4 h-[10px] flex flex-col justify-between z-10">
                <span 
                  className="w-full h-[1.5px] transition-transform duration-500 origin-center"
                  style={{
                    backgroundColor: isMenuOpen ? colors.white : pillText,
                    transform: isMenuOpen ? 'translateY(4px) rotate(45deg)' : 'none',
                  }}
                />
                <span 
                  className="w-full h-[1.5px] transition-transform duration-500 origin-center"
                  style={{
                    backgroundColor: isMenuOpen ? colors.white : pillText,
                    transform: isMenuOpen ? 'translateY(-4px) rotate(-45deg)' : 'none',
                  }}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Ultra Smooth Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto"
            style={{ 
              backgroundColor: colors.dark,
              backdropFilter: 'blur(30px)',
            }}
          >
            {/* Background Texture/Noise for Premium Feel */}
            <div 
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
            />

            <div className="relative z-10 w-full max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between md:items-end gap-8 md:gap-16 px-8 md:px-24 py-24 pb-28 md:py-24">
              
              {/* Primary Links */}
              <div className="flex flex-col gap-2 sm:gap-3 md:gap-6">
                {[...navLinks, { name: 'Contact', href: '#contact' }].map((link, index) => (
                  <div key={link.name} className="overflow-hidden">
                    <motion.a 
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      initial={{ y: "120%", rotate: 2 }}
                      animate={{ y: 0, rotate: 0 }}
                      exit={{ y: "120%", rotate: 2 }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
                      className="text-[2.5rem] xs:text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black flex text-white uppercase tracking-tighter hover:text-[#E8651A] transition-colors duration-500 inline-block"
                      style={{ lineHeight: 0.9 }}
                    >
                       {link.name}
                    </motion.a>
                  </div>
                ))}
              </div>

              {/* Secondary Info Layout */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-row md:flex-col flex-wrap gap-6 md:gap-8 md:pb-8"
              >
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#E8651A] mb-3">Location</h4>
                  <p className="text-xs md:text-base text-[#5C7A8C] font-serif italic leading-relaxed">
                    803/804, Trinity Orion, Vesu<br/>
                    Surat, 395007
                  </p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#E8651A] mb-3">Contact</h4>
                  <p className="text-xs md:text-base text-[#5C7A8C] font-serif italic leading-relaxed">
                    info@roovanta.com<br/>
                    +91 97269 46138
                  </p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#E8651A] mb-3">Social</h4>
                  <div className="flex gap-4 md:gap-6">
                    {['LinkedIn', 'Twitter', 'Instagram'].map((s) => (
                      <a key={s} href="#" className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-white hover:text-[#E8651A] transition-colors">
                        {s}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar