import { motion } from 'framer-motion'

/**
 * RollingText:
 * An ultra-smooth Exo Ape / fluid.glass style hover effect.
 * The characters smoothly translate up and fade out, while a clone slides in from the bottom.
 */
export const RollingText = ({ text, className = "" }) => {
  return (
    <motion.div 
      className={`relative overflow-hidden flex whitespace-pre ${className}`}
      initial="initial"
      whileHover="hover"
      animate="initial"
    >
      <div className="flex">
        {text.split('').map((char, i) => (
          <motion.span
            key={i}
            variants={{
              initial: { y: 0 },
              hover: { y: "-110%" }
            }}
            transition={{
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
              delay: i * 0.02
            }}
            className="inline-block origin-bottom will-change-transform"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </div>
      <div className="absolute top-0 left-0 flex">
        {text.split('').map((char, i) => (
          <motion.span
            key={i}
            variants={{
              initial: { y: "110%" },
              hover: { y: 0 }
            }}
            transition={{
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
              delay: i * 0.02
            }}
            className="inline-block origin-bottom will-change-transform"
          >
           {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * AnimatedTextReveal:
 * Splits text into words natively mapped inside of overflow-hidden spans.
 * The text organically translates up as it scrolls into view using GSAP ScrollTrigger.
 */
export const AnimatedTextReveal = ({ text, delay = 0, className = "", wordDelay = 0.03 }) => {
  const words = text.split(" ")
  const containerRef = useRef(null)
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.reveal-word', 
        { y: '110%' },
        {
          y: '0%',
          duration: 1.2,
          ease: 'power4.out',
          stagger: wordDelay,
          delay: delay,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    }, containerRef)
    
    return () => ctx.revert()
  }, [delay, wordDelay])
  
  return (
    <span ref={containerRef} className={`inline-flex flex-wrap ${className}`}>
      {words.map((word, i) => (
         <span key={i} className="overflow-hidden inline-flex mr-[0.25em] pb-[0.1em]">
           <span className="reveal-word inline-block will-change-transform" style={{ transform: 'translateY(110%)' }}>
             {word}
           </span>
         </span>
      ))}
    </span>
  )
}
