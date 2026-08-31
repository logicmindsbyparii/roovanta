import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useTransform, useScroll } from 'framer-motion'
import { AnimatedTextReveal } from '../components/effects/Typography'
import TrackChangesOutlinedIcon from '@mui/icons-material/TrackChangesOutlined'; // Target/Precision
import EmojiObjectsOutlinedIcon from '@mui/icons-material/EmojiObjectsOutlined'; // Innovation
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined'; // Integrity

gsap.registerPlugin(ScrollTrigger)

// Animated Stat Counter
const StatCounter = ({ value, label, suffix = '', duration = 2, delay = 0 }) => {
  const [count, setCount] = useState(0)
  const counterRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            let start = 0
            const end = parseInt(value)
            const increment = end / (duration * 60)
            const timer = setInterval(() => {
              start += increment
              if (start >= end) {
                setCount(end)
                clearInterval(timer)
              } else {
                setCount(Math.floor(start))
              }
            }, 16)
            return () => clearInterval(timer)
          }, delay * 1000)
        }
      },
      { threshold: 0.3 }
    )

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => observer.disconnect()
  }, [value, duration, delay])

  return (
    <motion.div 
      ref={counterRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: delay }}
      viewport={{ once: true }}
      className="text-center relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-brand-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
      <div 
        className="text-4xl md:text-5xl lg:text-6xl font-normal mb-2"
        style={{ 
          fontFamily: "Georgia, 'Times New Roman', serif",
          background: 'linear-gradient(135deg, #EDE8DF, #8C99A1)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {count}{suffix}
      </div>
      <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-[#5C7A8C]">
        {label}
      </p>
    </motion.div>
  )
}

// Main About Component
const About = () => {
  const sectionRef = useRef(null)
  const imageContainerRef = useRef(null)
  const imageRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  // Colors based on premium fluid.glass theme references
  const colors = {
    bg: '#060608',
    text: '#EDE8DF',
    muted: 'rgba(237, 232, 223, 0.6)',
    accent: '#E0652F', // Brand orange
    border: 'rgba(237, 232, 223, 0.08)',
    cardBg: 'rgba(255, 255, 255, 0.02)',
  }

  const stats = [
    { value: '10', label: 'Years of Excellence', suffix: '+' },
    { value: '100', label: 'Projects Delivered', suffix: '+' },
    { value: '50', label: 'Expert Professionals', suffix: '+' },
    { value: '98', label: 'Client Satisfaction', suffix: '%' },
  ]

  const values = [
    { 
      icon: <TrackChangesOutlinedIcon fontSize="large" />, 
      title: 'Mission', 
      description: 'To provide technical expertise and comprehensive support with quality that enables clients to successfully plan, execute and deliver innovative projects.' 
    },
    { 
      icon: <EmojiObjectsOutlinedIcon fontSize="large" />, 
      title: 'Vision', 
      description: 'To be trusted and ethical organisation for complete technical, Managerial and execution support from idea to delivery.' 
    },
    { 
      icon: <HandshakeOutlinedIcon fontSize="large" />, 
      title: 'Values', 
      description: 'Integrity, Trust, Excellence, Innovation, Ownership, Collaboration and Sustainability' 
    },
  ]

  useEffect(() => {
    // Parallax effect for the image using GSAP
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: imageContainerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      ref={sectionRef}
      id="about"
      className="py-24 md:py-48 px-6 lg:px-12 relative overflow-hidden"
      style={{ backgroundColor: colors.bg }}
    >
      {/* Premium Minimal Gradient Lights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[#1F4E63]/10 to-transparent rounded-full blur-[120px] opacity-60" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#E0652F]/5 to-transparent rounded-full blur-[100px] opacity-40" />
      </div>

      <div className="max-w-[1700px] mx-auto relative z-10">
        
        {/* Cinematic Header */}
        <div className="mb-20 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-6 mb-12"
          >
            <div className="flex items-center gap-4">
              <span className="w-12 h-[1px] opacity-30" style={{ backgroundColor: colors.accent }} />
              <span 
                className="text-[10px] font-bold tracking-[0.2em] uppercase"
                style={{ color: colors.accent }}
              >
                Our Story
              </span>
              <span className="w-12 h-[1px] opacity-30" style={{ backgroundColor: colors.accent }} />
            </div>
            
            <h2 className="text-center font-black text-[10vw] md:text-[6vw] uppercase tracking-tighter leading-[0.85] text-[#EDE8DF]">
              <AnimatedTextReveal text="Engineering the" delay={0.1} />
              <br />
              <span className="text-[#E0652F]">
                <AnimatedTextReveal text="future, today" delay={0.3} />
              </span>
            </h2>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column - Content */}
          <motion.div 
            className="lg:col-span-6 space-y-12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="space-y-8">
              <h3 
                className="text-2xl md:text-3xl font-light"
                style={{ color: colors.text, fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                A venture of highly talented, motivated, and goal-oriented technocrats.
              </h3>
              
              <p className="text-lg md:text-xl leading-relaxed" style={{ color: colors.muted }}>
                Roovanta Consulting Engineers is founded and managed by professionals with multi-disciplinary skills and wide-spectrum experience in the construction industry — built on a "Client Centric" model for managing TIME, COST, and QUALITY.
              </p>
              
              <p className="text-base md:text-lg leading-relaxed" style={{ color: "rgba(237, 232, 223, 0.4)" }}>
                We provide end-to-end project management services (pre-construction to post-construction), design services with our integrated in-house design team, development solutions from feasibility assessment to complete hand-over, cost consultancy, and real estate allied services.
              </p>
            </div>

            {/* Core Values - Glassmorphic Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 + (index * 0.1) }}
                  viewport={{ once: true }}
              className="value-card relative overflow-hidden p-5 md:p-8 rounded-2xl group flex flex-col items-start gap-4 transition-all duration-500"
                  style={{ 
                    backgroundColor: colors.cardBg,
                    border: `1px solid ${colors.border}`,
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div 
                    className="p-3 rounded-xl inline-flex mb-2 transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1"
                    style={{ 
                      backgroundColor: 'rgba(237, 232, 223, 0.05)',
                      color: colors.accent,
                      border: `1px solid ${colors.border}`
                    }}
                  >
                    {value.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-medium mb-2 tracking-wide" style={{ color: colors.text }}>
                      {value.title}
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(237, 232, 223, 0.5)" }}>
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Cinematic Image Reveal */}
          <div className="lg:col-span-6 w-full relative">
            <div 
              ref={imageContainerRef}
              className="relative w-full h-[350px] sm:h-[500px] md:h-[700px] lg:h-[800px] rounded-[2rem] overflow-hidden"
              style={{ border: `1px solid ${colors.border}` }}
            >
              <motion.div 
                className="absolute inset-0"
                initial={{ filter: 'grayscale(100%)', scale: 1.1 }}
                whileInView={{ filter: 'grayscale(30%)', scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <div 
                  ref={imageRef}
                  className="w-full h-[120%] bg-cover bg-center -top-[10%] relative"
                  style={{ 
                    backgroundImage: `url(https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1631&auto=format&fit=crop)`,
                  }}
                />
              </motion.div>

              {/* Edge gradients for blending */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#060608] via-transparent to-[#060608] opacity-30" />

              {/* Cinematic Floating Badge */}
              <motion.div
                className="absolute bottom-10 left-10 px-6 py-3 rounded-full backdrop-blur-xl flex items-center gap-3"
                style={{ 
                  backgroundColor: 'rgba(6, 6, 8, 0.6)',
                  border: `1px solid ${colors.border}`,
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold" style={{ color: colors.text }}>
                  Est. 2019
                </span>
              </motion.div>
            </div>
            
            {/* Outline decorative box underlying image */}
            <motion.div 
              className="absolute -inset-4 border border-white/5 rounded-[2.5rem] -z-10 pointer-events-none hidden md:block"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              viewport={{ once: true }}
            />
          </div>
        </div>

        {/* Stats Section - Premium Pill / Dashboard layout */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-32 pt-16 relative"
        >
          <div 
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-16" 
            style={{ 
               background: `linear-gradient(to bottom, transparent, ${colors.accent}, transparent)`,
               opacity: 0.3 
            }} 
          />
          
          <div 
             className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 p-8 md:p-12 rounded-[2rem] relative z-10"
             style={{ 
               backgroundColor: 'rgba(255, 255, 255, 0.01)',
               border: `1px solid ${colors.border}`,
               backdropFilter: 'blur(20px)',
             }}
          >
            {stats.map((stat, index) => (
              <StatCounter
                key={index}
                value={stat.value}
                label={stat.label}
                suffix={stat.suffix}
                delay={index * 0.15}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About