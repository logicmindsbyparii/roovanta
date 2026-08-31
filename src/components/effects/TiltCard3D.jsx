import { useRef, useEffect } from 'react'
import gsap from 'gsap'

const TiltCard3D = ({ children, className = "", intensity = 10, perspective = 1000 }) => {
  const cardRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const card = cardRef.current
    const content = contentRef.current

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      
      const rotateX = ((y - centerY) / centerY) * -intensity
      const rotateY = ((x - centerX) / centerX) * intensity
      
      gsap.to(content, {
        rotateX,
        rotateY,
        duration: 0.5,
        ease: 'power2.out',
      })

      // Add highlight effect
      const shine = (x / rect.width) * 100
      card.style.background = `radial-gradient(circle at ${shine}% ${(y / rect.height) * 100}%, rgba(255,255,255,0.15) 0%, transparent 60%)`
    }

    const handleMouseLeave = () => {
      gsap.to(content, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.8,
        ease: 'elastic.out(1, 0.3)',
      })
      card.style.background = 'transparent'
    }

    card.addEventListener('mousemove', handleMouseMove)
    card.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      card.removeEventListener('mousemove', handleMouseMove)
      card.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [intensity])

  return (
    <div
      ref={cardRef}
      className={`relative overflow-hidden rounded-3xl ${className}`}
      style={{ perspective: `${perspective}px` }}
    >
      <div
        ref={contentRef}
        className="w-full h-full transition-transform duration-100"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {children}
      </div>
    </div>
  )
}

export default TiltCard3D