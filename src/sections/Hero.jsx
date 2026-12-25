import { useEffect, useRef, useState, useCallback, Suspense, lazy } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import InteractiveGrid from '../components/effects/InteractiveGrid'

gsap.registerPlugin(ScrollTrigger) 

// Lazy load Three.js components
const ThreeScene = lazy(() => import('../components/effects/Hero3DScene'))

// Animated Letter Component - OPTIMIZED
const AnimatedLetter = ({ char, index }) => {
  const [isHovered, setIsHovered] = useState(false)
  
  return (
    <motion.span
      className="inline-block cursor-default relative will-change-transform"
      style={{ transformStyle: 'preserve-3d', perspective: 800 }}
      initial={{ opacity: 0, y: 100, rotateX: -40, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
      transition={{ 
        duration: 0.8,
        delay: 0.1 + index * 0.04,
        ease: [0.21, 1.02, 0.73, 1],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.span
        animate={{
          scale: isHovered ? 1.15 : 1,
          color: isHovered ? '#E0652F' : '#1F4E63',
          y: isHovered ? -15 : 0,
          textShadow: isHovered 
            ? '0px 15px 30px rgba(224, 101, 47, 0.4)' 
            : '0px 0px 0px rgba(0,0,0,0)'
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        style={{ 
          display: 'inline-block',
          fontWeight: 900,
        }}
      >
        {char}
      </motion.span>
    </motion.span>
  )
}

// Magnetic Button - OPTIMIZED
const MagneticButton = ({ children, onClick }) => {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const springConfig = { stiffness: 150, damping: 15, mass: 0.1 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  return (
    <motion.button
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={(e) => {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        x.set((e.clientX - (rect.left + rect.width / 2)) * 0.3)
        y.set((e.clientY - (rect.top + rect.height / 2)) * 0.3)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      onClick={onClick}
      className="relative px-8 md:px-12 py-3 md:py-4 text-xs md:text-sm uppercase tracking-[0.25em] font-bold rounded-full overflow-hidden group shadow-card-hover will-change-transform"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="absolute inset-0 bg-brand-teal transition-colors duration-300" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-brand-orange via-brand-soft-orange to-brand-orange bg-[length:200%_auto] animate-gradient" />
      <span className="relative z-10 flex items-center gap-3 text-white transition-transform duration-300 group-hover:scale-105">
        {children}
      </span>
    </motion.button>
  )
}

// Main Hero Component - ULTRA OPTIMIZED
const Hero = () => {
  const [shouldRender3D, setShouldRender3D] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const containerRef = useRef(null)
  const doorLeftRef = useRef(null)
  const doorRightRef = useRef(null)
  const contentRef = useRef(null)
  const taglineRef = useRef(null)
  const scrollHintRef = useRef(null)
  const accentRef = useRef(null)

  const colors = {
    primary: '#1F4E63',
    secondary: '#E0652F',
    muted: '#6B7C85',
  }

  const title = "ROOVANTA"

  // Check mobile and load 3D
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)

    // Delay 3D rendering for performance
    const timer = setTimeout(() => {
      if (!isMobile) setShouldRender3D(true)
    }, 400)

    return () => {
      window.removeEventListener('resize', checkMobile)
      clearTimeout(timer)
    }
  }, [isMobile])

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      
      tl.from(taglineRef.current, {
        opacity: 0,
        y: 30,
        filter: 'blur(4px)',
        duration: 1,
      }, 0.8)
      .from(scrollHintRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.8,
      }, 1.2)
      .from(accentRef.current, {
        opacity: 0,
        scale: 0.5,
        rotate: -180,
        duration: 1.2,
        ease: 'back.out(1.2)',
      }, 0.5)

      // Door opening scroll trigger
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: '+=500',
        scrub: 1.2, // Smooth scrubbing
        onUpdate: (self) => {
          const progress = self.progress
          
          if (doorLeftRef.current && doorRightRef.current) {
            const easeProgress = 1 - Math.pow(1 - progress, 1.4) // Cubic ease out
            
            // Bypass React state & GSAP's set() for maximum performance mapping
            doorLeftRef.current.style.transform = `translate3d(${-window.innerWidth * easeProgress * 0.55}px, 0, 0) rotateY(${easeProgress * 5}deg)`
            doorRightRef.current.style.transform = `translate3d(${window.innerWidth * easeProgress * 0.55}px, 0, 0) rotateY(${-easeProgress * 5}deg)`
            
            doorLeftRef.current.style.opacity = 1 - progress * 0.3
            doorRightRef.current.style.opacity = 1 - progress * 0.3
          }
          
          if (contentRef.current) {
            // Apply scale, translate and opacity via CSS for 60fps
            contentRef.current.style.transform = `scale(${1 - progress * 0.08}) translate3d(0, ${progress * 60}px, 0)`
            contentRef.current.style.opacity = Math.max(0, 1 - progress * 1.6)
          }
        },
      })

    }, containerRef)
    
    return () => ctx.revert()
    
  }, [])

  const handleExplore = useCallback(() => {
    window.scrollTo({
      top: window.innerHeight * 0.85,
      behavior: 'smooth'
    })
  }, [])

  return (
    <section 
      id="home"
      ref={containerRef}
      className="relative w-full overflow-hidden bg-gray-50 bg-opacity-50"
      style={{ height: '100vh' }}
    >
      {/* Interactive Architectural Grid Overlay */}
      <InteractiveGrid colors={colors} />

      {/* 3D Scene - Lazy Loaded */}
      {shouldRender3D && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 z-10 opacity-80 mix-blend-darken">
            <ThreeScene />
          </div>
        </Suspense>
      )}

      {/* Background fallback for mobile */}
      {isMobile && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100 z-0" />
      )}

      {/* Left Door - Premium Glassmorphic feel */}
      <motion.div 
        ref={doorLeftRef}
        className="absolute top-0 left-0 w-1/2 h-full will-change-transform flex justify-end"
        style={{ 
          zIndex: 20,
          background: 'linear-gradient(to right, #FFFFFF, rgba(250,250,252,0.95))',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          boxShadow: '10px 0 50px rgba(31, 78, 99, 0.05)',
          transformOrigin: 'left center',
          borderRight: '1px solid rgba(31, 78, 99, 0.08)',
          perspective: '1200px'
        }}
      >
        <div className="absolute right-0 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-brand-orange/20 to-transparent" />
        <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
      </motion.div>

      {/* Right Door - Premium Glassmorphic feel */}
      <motion.div 
        ref={doorRightRef}
        className="absolute top-0 right-0 w-1/2 h-full will-change-transform flex justify-start"
        style={{ 
          zIndex: 20,
          background: 'linear-gradient(to left, #FFFFFF, rgba(250,250,252,0.95))',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          boxShadow: '-10px 0 50px rgba(31, 78, 99, 0.05)',
          transformOrigin: 'right center',
          borderLeft: '1px solid rgba(31, 78, 99, 0.08)',
          perspective: '1200px'
        }}
      >
        <div className="absolute left-0 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-brand-orange/20 to-transparent" />
        <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
      </motion.div>

      {/* Center Content */}
      <motion.div 
        ref={contentRef}
        className="absolute inset-0 flex flex-col items-center justify-center will-change-transform"
        style={{ zIndex: 30 }}
      >
        <div className="text-center px-4 w-full max-w-[1400px] mx-auto flex flex-col items-center">
          
          {/* Futuristic Accent Ring */}
          <motion.div 
            ref={accentRef}
            className="w-16 h-16 rounded-full mx-auto mb-8 relative flex items-center justify-center"
            style={{ 
              border: `1px dashed ${colors.secondary}40`,
              backgroundColor: 'rgba(255,255,255,0.7)',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 8px 32px rgba(31, 78, 99, 0.08)'
             }}
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          >
            <motion.div 
              className="w-3 h-3 rounded-full"
              style={{ 
                backgroundColor: colors.secondary,
                boxShadow: `0 0 15px ${colors.secondary}, 0 0 30px ${colors.secondary}60`,
              }}
              animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
          
          {/* Fluid Typography Title */}
          <div className="mb-6 w-full px-2" style={{ perspective: '1200px' }}>
            <h1 
              className="font-extrabold leading-[0.85] tracking-tighter"
              style={{ 
                fontSize: 'clamp(3.5rem, 15vw, 12rem)',
                color: colors.primary 
              }}
            >
              {title.split('').map((char, index) => (
                <AnimatedLetter key={index} char={char} index={index} />
              ))}
            </h1>
          </div>
          
          {/* Elegant Decorative Elements */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <motion.div 
              className="h-[1px]"
              style={{ width: 'clamp(3rem, 8vw, 6rem)', background: `linear-gradient(90deg, transparent, ${colors.primary}40)` }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 1 }}
            />
            <motion.div 
              initial={{ scale: 0, rotate: 0 }}
              animate={{ scale: 1, rotate: 45 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="w-2 h-2"
              style={{ backgroundColor: colors.secondary }}
            />
            <motion.div 
              className="h-[1px]"
              style={{ width: 'clamp(3rem, 8vw, 6rem)', background: `linear-gradient(-90deg, transparent, ${colors.primary}40)` }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 1 }}
            />
          </div>
          
          {/* Tagline */}
          <motion.p 
            ref={taglineRef}
            className="text-xs sm:text-sm md:text-base lg:text-lg mb-12 max-w-2xl mx-auto"
            style={{ 
              color: colors.primary,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              fontWeight: '600',
              opacity: 0.8
            }}
          >
            Rooting advance technical assistant
          </motion.p>
          
          {/* Magnetic Hover Button */}
          <div className="relative group perspective-[800px]">
             {/* Glow Behind Button */}
             <div className="absolute inset-0 bg-brand-orange opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-700"/>
            <MagneticButton onClick={handleExplore}>
              Explore Projects
              <motion.svg 
                className="w-4 h-4 md:w-5 md:h-5" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </motion.svg>
            </MagneticButton>
          </div>
        </div>
      </motion.div>

      {/* Refined Scroll Hint */}
      <motion.div 
        ref={scrollHintRef}
        className="absolute bottom-8 left-1/2 flex flex-col items-center"
        style={{ transform: 'translateX(-50%)', zIndex: 30 }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <p className="text-[10px] uppercase tracking-[0.4em] font-bold mb-3" style={{ color: colors.muted }}>
          Scroll
        </p>
        <div className="w-[1px] h-14 relative overflow-hidden rounded-full" style={{ background: `${colors.muted}30` }}>
          <motion.div 
            className="absolute top-0 left-0 w-full h-1/2 rounded-full"
            style={{ background: `linear-gradient(to bottom, transparent, ${colors.secondary}, transparent)` }}
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </motion.div>

      {/* Elegant Inner Glass Frame Wrapper */}
      <div 
        className="absolute pointer-events-none rounded-2xl hidden sm:block" 
        style={{ 
          inset: '20px', 
          zIndex: 40, 
          border: '1px solid rgba(255,255,255,0.4)',
          boxShadow: 'inset 0 0 30px rgba(31, 78, 99, 0.05)',
          mixBlendMode: 'overlay'
        }} 
      />
    </section>
  )
}

export default Hero