import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { AnimatedTextReveal } from '../components/effects/Typography'

gsap.registerPlugin(ScrollTrigger) 

// Enquiries open in WhatsApp to this number (country code first, digits only)
const WHATSAPP_NUMBER = '919726946138'

const Contact = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const formRef = useRef(null)
  const infoRef = useRef(null)
  const mapRef = useRef(null)
  const [showSuccess, setShowSuccess] = useState(false)
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  })

  const colors = {
    primary: '#0D2B3E',
    secondary: '#E8651A',
    muted: '#5C7A8C',
    light: '#E8EDF2',
    white: '#FFFFFF',
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      })

      tl.from(formRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: 'power2.out',
      }, '-=0.3')
      .from(infoRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: 'power2.out',
      }, '-=0.5')
      .from(mapRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power2.out',
      }, '-=0.3')

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const text = [
      'New enquiry from the Roovanta website',
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      formData.phone && `Phone: ${formData.phone}`,
      formData.projectType && `Project type: ${formData.projectType}`,
      `Message: ${formData.message}`,
    ].filter(Boolean).join('\n')
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

    // Fall back to the same tab if the browser blocks the new one
    const opened = window.open(url, '_blank')
    if (opened) opened.opener = null
    else window.location.href = url

    // The form keeps its values: the visitor still has to press Send in WhatsApp
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 8000)
  }

  const contactInfo = [
    {
      icon: '📍',
      title: 'Visit Us',
      lines: ['ROOVANTA CONSULTING ENGINEERS', '803/804, Trinity Orion, Near Jolly Residency', 'Vesu, Surat-395007'],
    },
    {
      icon: '📞',
      title: 'Call Us',
      lines: ['+91 97269 46138'],
    },
    {
      icon: '✉️',
      title: 'Email Us',
      lines: ['info@roovanta.com'],
    },
  ]

  return (
    <section 
      ref={sectionRef}
      id="contact"
      className="py-24 md:py-32 px-6 lg:px-12 relative overflow-hidden"
      style={{ backgroundColor: colors.white }}
    >
      {/* Simple Background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{ background: `radial-gradient(circle at 50% 50%, ${colors.primary} 0%, transparent 70%)` }}
      />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header */}
        <div className="mb-12 lg:mb-16 text-center">
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-3"
            style={{ color: colors.primary, letterSpacing: '-0.02em', fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            <AnimatedTextReveal text="Let's Build Together" />
          </h2>
          <div 
            className="text-lg font-light max-w-xl mx-auto"
            style={{ color: colors.muted }}
          >
            <AnimatedTextReveal delay={0.2} text="Have a project in mind? We'd love to hear about it." />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Form - SIMPLE & STABLE */}
          <div ref={formRef}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: colors.primary }}>
                  Name <span className="text-[#E8651A]">*</span>
                </label>
                <input 
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg outline-none transition-all duration-200"
                  style={{ 
                    backgroundColor: colors.light + '30',
                    border: `1px solid ${colors.light}`,
                    color: colors.primary,
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = colors.secondary
                    e.currentTarget.style.backgroundColor = colors.white
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = colors.light
                    e.currentTarget.style.backgroundColor = colors.light + '30'
                  }}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: colors.primary }}>
                  Email <span className="text-[#E8651A]">*</span>
                </label>
                <input 
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg outline-none transition-all duration-200"
                  style={{ 
                    backgroundColor: colors.light + '30',
                    border: `1px solid ${colors.light}`,
                    color: colors.primary,
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = colors.secondary
                    e.currentTarget.style.backgroundColor = colors.white
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = colors.light
                    e.currentTarget.style.backgroundColor = colors.light + '30'
                  }}
                />
              </div>

              <div className="grid grid-cols-1 xs:grid-cols-2 gap-4" style={{ gridTemplateColumns: undefined }}>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: colors.primary }}>
                    Phone
                  </label>
                  <input 
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg outline-none transition-all duration-200"
                    style={{ 
                      backgroundColor: colors.light + '30',
                      border: `1px solid ${colors.light}`,
                      color: colors.primary,
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = colors.secondary
                      e.currentTarget.style.backgroundColor = colors.white
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = colors.light
                      e.currentTarget.style.backgroundColor = colors.light + '30'
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: colors.primary }}>
                    Project Type
                  </label>
                  <select 
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg outline-none transition-all duration-200 cursor-pointer"
                    style={{ 
                      backgroundColor: colors.light + '30',
                      border: `1px solid ${colors.light}`,
                      color: colors.primary,
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = colors.secondary
                      e.currentTarget.style.backgroundColor = colors.white
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = colors.light
                      e.currentTarget.style.backgroundColor = colors.light + '30'
                    }}
                  >
                    <option value="">Select type</option>
                    <option value="structural">Structural Engineering</option>
                    <option value="energy">Energy Systems</option>
                    <option value="water">Water Resources</option>
                    <option value="industrial">Industrial Projects</option>
                    <option value="environmental">Environmental Consulting</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: colors.primary }}>
                  Message <span className="text-[#E8651A]">*</span>
                </label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg outline-none resize-none transition-all duration-200"
                  style={{ 
                    backgroundColor: colors.light + '30',
                    border: `1px solid ${colors.light}`,
                    color: colors.primary,
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = colors.secondary
                    e.currentTarget.style.backgroundColor = colors.white
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = colors.light
                    e.currentTarget.style.backgroundColor = colors.light + '30'
                  }}
                />
              </div>
              
              <button 
                type="submit"
                className="w-full py-3.5 rounded-lg text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:scale-[1.01]"
                style={{ 
                  backgroundColor: colors.primary,
                  color: colors.white,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = colors.secondary
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = colors.primary
                }}
              >
                Send on WhatsApp →
              </button>
            </form>
          </div>

          {/* Contact Info - SIMPLE & STABLE */}
          <div ref={infoRef}>
            <div 
              className="p-7 rounded-2xl"
              style={{ 
                backgroundColor: colors.light + '20',
                border: `1px solid ${colors.light}`,
              }}
            >
              {contactInfo.map((item, index) => (
                <div 
                  key={index}
                  className={`flex items-start gap-4 ${index < contactInfo.length - 1 ? 'mb-6 pb-6 border-b' : ''}`}
                  style={{ borderBottomColor: colors.light }}
                >
                  <div className="text-2xl w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: colors.white }}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-base font-bold mb-1.5" style={{ color: colors.primary }}>
                      {item.title}
                    </h4>
                    {item.lines.map((line, i) => (
                      <p key={i} className="text-sm" style={{ color: colors.muted }}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Social Links - SIMPLE */}
            <div className="mt-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: colors.muted }}>
                Follow Us
              </p>
              <div className="flex justify-center gap-3">
                {['in', '𝕏', 'ig', 'f'].map((icon, i) => (
                  <a 
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
                    style={{ 
                      border: `1px solid ${colors.light}`,
                      color: colors.primary,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = colors.secondary
                      e.currentTarget.style.color = colors.white
                      e.currentTarget.style.borderColor = colors.secondary
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                      e.currentTarget.style.color = colors.primary
                      e.currentTarget.style.borderColor = colors.light
                    }}
                  >
                    <span className="text-sm font-bold">{icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Map - SIMPLE */}
        <div 
          ref={mapRef}
          className="w-full h-[250px] rounded-2xl overflow-hidden mt-12"
          style={{ 
            backgroundColor: colors.light + '20',
            border: `1px solid ${colors.light}`,
          }}
        >
          <div className="w-full h-full flex items-center justify-center" style={{ color: colors.muted }}>
            <div className="text-center">
              <span className="text-3xl mb-2 block">🗺️</span>
              <p className="text-base font-medium" style={{ color: colors.primary }}>803/804, Trinity Orion, Vesu, Surat</p>
              <p className="text-sm">Open in Google Maps →</p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Toast - SIMPLE */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-6 right-6 z-50 bg-white rounded-xl shadow-lg p-4 border border-[#E8EDF2] max-w-sm"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-lg">✓</div>
            <div>
              <p className="font-semibold text-[#0D2B3E]">Almost done!</p>
              <p className="text-xs text-[#5C7A8C]">Press Send in WhatsApp to deliver your message.</p>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  )
}

export default Contact