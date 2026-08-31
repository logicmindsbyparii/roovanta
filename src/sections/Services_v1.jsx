import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    id: '01',
    title: 'Project Management',
    category: 'Delivery Excellence',
    tagline: 'Orchestrating complexity into seamless execution',
    description: 'Comprehensive project oversight ensuring delivery excellence and stakeholder satisfaction across complex engineering initiatives.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
    icon: '📊',
    accent: '#E8651A',
    stats: [
      { label: 'Projects Delivered', value: '300+' },
      { label: 'On-Time Delivery', value: '98%' },
      { label: 'Budget Adherence', value: '97%' },
    ],
    features: [
      // 'PMI Methodology Framework',
      'Risk Assessment & Mitigation',
      'Cost Control & Optimization',
      'Quality Assurance Programs',
      'Critical Path Scheduling',
      'Stakeholder Communication',
      'Resource Allocation',
      'Performance Analytics',
    ],
    methodology: [
      { phase: '01', title: 'Initiation', description: 'Define scope, objectives, and key stakeholders' },
      { phase: '02', title: 'Planning', description: 'Develop comprehensive project plans and timelines' },
      { phase: '03', title: 'Execution', description: 'Coordinate resources and manage deliverables' },
      { phase: '04', title: 'Monitoring', description: 'Track progress and implement adjustments' },
      { phase: '05', title: 'Closure', description: 'Final delivery and lessons learned documentation' },
    ],
    caseStudies: [
      { name: 'Skyline Residences', value: '$120M', duration: '36 months' },
      { name: 'Tech Park One', value: '$85M', duration: '28 months' },
    ],
  },
  {
    id: '02',
    title: 'Technical Advisory',
    category: 'Strategic Consulting',
    tagline: 'Transforming complex challenges into strategic advantages',
    description: 'Expert consulting on complex engineering challenges and strategic infrastructure planning with data-driven insights.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=90',
    icon: '🔬',
    accent: '#0D2B3E',
    stats: [
      { label: 'Reports Delivered', value: '500+' },
      { label: 'Client Satisfaction', value: '99%' },
      { label: 'Industry Experience', value: '25+ yrs' },
    ],
    features: [
      'Feasibility Studies & Analysis',
      'Technical Due Diligence',
      'Expert Witness Testimony',
      'Value Engineering',
      'Sustainability Consulting',
      'Market & Competitive Analysis',
      'Regulatory Compliance',
      'Strategic Planning',
    ],
    methodology: [
      { phase: '01', title: 'Assessment', description: 'Evaluate current state and requirements' },
      { phase: '02', title: 'Analysis', description: 'Deep dive into technical and financial data' },
      { phase: '03', title: 'Recommendation', description: 'Develop actionable strategic insights' },
      { phase: '04', title: 'Implementation', description: 'Support execution of recommendations' },
      { phase: '05', title: 'Review', description: 'Measure outcomes and optimize strategies' },
    ],
    caseStudies: [
      { name: 'Riverside Township', value: '$200M', duration: '48 months' },
      { name: 'Healthcare City', value: '$150M', duration: '36 months' },
    ],
  },
]

// Detail Modal Component - Fixed & Smooth
const ServiceDetailModal = ({ service, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview')

  if (!service) return null

  // Keyboard navigation - ESC to close and restrict body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      data-lenis-prevent="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: '#060608',
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '40px 24px 60px',
          minHeight: '100vh',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button - Fixed Position */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            top: 24,
            right: 24,
            width: 48,
            height: 48,
            borderRadius: '50%',
            border: '1px solid rgba(237, 232, 223, 0.18)',
            background: 'rgba(6, 6, 8, 0.8)',
            backdropFilter: 'blur(8px)',
            color: '#EDE8DF',
            fontSize: 24,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.25s ease',
            zIndex: 101,
          }}
          className="nav-btn"
          aria-label="Close"
        >
          ×
        </motion.button>

        {/* Header */}
        <div style={{ marginBottom: 40, paddingRight: 50 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
              style={{ fontSize: 48 }}
            >
              {service.icon}
            </motion.span>
            <div>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: service.accent,
                  marginBottom: 8,
                }}
              >
                {service.category}
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  fontSize: 'clamp(36px, 5vw, 64px)',
                  fontWeight: 400,
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  color: '#EDE8DF',
                  margin: 0,
                }}
              >
                {service.title}
              </motion.h2>
            </div>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{
              fontFamily: 'Georgia, serif',
              fontStyle: 'italic',
              fontSize: 18,
              color: 'rgba(237, 232, 223, 0.4)',
              margin: '16px 0 0',
            }}
          >
            "{service.tagline}"
          </motion.p>
        </div>

        {/* Quick Stats Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
            gap: 20,
            marginBottom: 40,
            padding: 24,
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(237, 232, 223, 0.06)',
            borderRadius: 16,
          }}
        >
          {service.stats.map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Georgia, serif', fontSize: 36, fontWeight: 400, color: service.accent, marginBottom: 4 }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(237, 232, 223, 0.4)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Tabs */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: 24, borderBottom: '1px solid rgba(237, 232, 223, 0.08)', marginBottom: 32 }}
        >
          {['overview', 'methodology', 'case studies'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: 'none',
                border: 'none',
                padding: '0 0 12px',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: activeTab === tab ? service.accent : 'rgba(237, 232, 223, 0.4)',
                cursor: 'pointer',
                borderBottom: activeTab === tab ? `2px solid ${service.accent}` : '2px solid transparent',
                transition: 'all 0.25s ease',
              }}
            >
              {tab}
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12" style={{ gridTemplateColumns: undefined }}>
                <div>
                  <h4 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', marginBottom: 20 }}>
                    Service Overview
                  </h4>
                  <p style={{ fontSize: 16, lineHeight: 1.8, color: 'rgba(237, 232, 223, 0.65)', marginBottom: 32 }}>
                    {service.description}
                  </p>
                  <h4 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', marginBottom: 20 }}>
                    Key Capabilities
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
                    {service.features.map((feature, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                        style={{ display: 'flex', alignItems: 'center', gap: 12 }}
                      >
                        <div style={{ width: 5, height: 5, borderRadius: '50%', background: service.accent, flexShrink: 0 }} />
                        <span style={{ fontSize: 14, color: 'rgba(237, 232, 223, 0.7)' }}>{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(237, 232, 223, 0.06)', borderRadius: 16, padding: 24 }}>
                    <h4 style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', marginBottom: 20 }}>
                      Why Choose This Service
                    </h4>
                    <ul style={{ margin: 0, paddingLeft: 20, color: 'rgba(237, 232, 223, 0.6)', fontSize: 14, lineHeight: 2 }}>
                      {/* <li>Proven track record with 300+ successful projects</li> */}
                      <li>Industry-certified professionals</li>
                      <li>Data-driven decision making</li>
                      <li>Transparent communication throughout</li>
                      <li>Post-engagement support included</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'methodology' && (
              <div>
                <h4 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', marginBottom: 24 }}>
                  Our Proven Approach
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                  {service.methodology.map((step, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      style={{ 
                        display: 'flex', 
                        gap: 24, 
                        padding: '20px 0', 
                        borderBottom: i < service.methodology.length - 1 ? '1px solid rgba(237, 232, 223, 0.06)' : 'none' 
                      }}
                    >
                      <div style={{ fontFamily: 'Georgia, serif', fontSize: 48, fontWeight: 300, color: service.accent, opacity: 0.3, lineHeight: 1, minWidth: 60 }}>
                        {step.phase}
                      </div>
                      <div>
                        <h5 style={{ fontSize: 18, fontWeight: 500, color: '#EDE8DF', marginBottom: 8 }}>{step.title}</h5>
                        <p style={{ fontSize: 14, color: 'rgba(237, 232, 223, 0.5)', margin: 0 }}>{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'case studies' && (
              <div>
                <h4 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', marginBottom: 24 }}>
                  Featured Case Studies
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {service.caseStudies.map((cs, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      style={{ 
                        background: 'rgba(255, 255, 255, 0.02)', 
                        border: '1px solid rgba(237, 232, 223, 0.06)', 
                        borderRadius: 16, 
                        padding: 24 
                      }}
                    >
                      <h5 style={{ fontSize: 20, fontFamily: 'Georgia, serif', color: '#EDE8DF', marginBottom: 16 }}>{cs.name}</h5>
                      <div style={{ display: 'flex', gap: 24 }}>
                        <div>
                          <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(237, 232, 223, 0.35)', marginBottom: 4 }}>
                            Project Value
                          </div>
                          <div style={{ fontSize: 18, fontFamily: 'Georgia, serif', color: service.accent }}>{cs.value}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(237, 232, 223, 0.35)', marginBottom: 4 }}>
                            Duration
                          </div>
                          <div style={{ fontSize: 18, fontFamily: 'Georgia, serif', color: service.accent }}>{cs.duration}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* CTA Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{ display: 'flex', justifyContent: 'center', marginTop: 48 }}
        >
          <button
            style={{
              background: service.accent,
              border: 'none',
              padding: '16px 48px',
              borderRadius: 40,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#060608',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
            }}
            className="explore-btn"
          >
            Schedule a Consultation
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

// Service Block Component (fluid.glass style)
const ServiceBlock = ({ service, index, onClick }) => {
  const blockRef = useRef(null)
  const imageRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: blockRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      })
    }, blockRef)

    return () => ctx.revert()
  }, [])

  return (
    <div 
      ref={blockRef}
      className={`relative w-full h-[60vh] md:h-[80vh] overflow-hidden mb-16 md:mb-32 ${index % 2 === 0 ? 'md:w-[85%]' : 'md:w-[85%] md:ml-auto'}`}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ cursor: 'pointer', borderRadius: '16px' }}
    >
      <div className="absolute inset-0 overflow-hidden rounded-2xl">
        <div 
          ref={imageRef}
          className="w-full h-[120%] bg-cover bg-center"
          style={{ 
            backgroundImage: `url(${service.image})`,
            top: '-10%', 
            position: 'relative',
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
            transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        />
        {/* Dynamic Dark Overlay for High Legibility */}
        <div 
          className="absolute inset-0 bg-black transition-all duration-700 ease-in-out" 
          style={{ 
            opacity: isHovered ? 0.3 : 0.6,
            backdropFilter: isHovered ? 'blur(0px)' : 'grayscale(100%) blur(2px)'
          }} 
        />
      </div>

      <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 text-white pointer-events-none drop-shadow-2xl">
        <div style={{ overflow: 'hidden' }}>
           <motion.h3
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="text-[14vw] md:text-[10vw] font-black uppercase tracking-tighter"
              style={{ lineHeight: 0.85 }}
           >
              {service.title.split(' ')[0]}
           </motion.h3>
        </div>
        {service.title.split(' ')[1] && (
          <div style={{ overflow: 'hidden' }}>
             <motion.h3
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="text-[14vw] md:text-[10vw] font-black uppercase tracking-tighter"
                style={{ lineHeight: 0.85 }}
             >
                {service.title.split(' ')[1]}
             </motion.h3>
          </div>
        )}
      </div>

      <div className="absolute bottom-10 left-10 text-white pointer-events-none">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, delay: 0.4 }}
           className="text-xs uppercase tracking-[0.2em] font-bold"
        >
          {service.category}
        </motion.div>
      </div>
      
      <div className="absolute bottom-8 right-8 overflow-hidden">
        <motion.div
          animate={{ y: isHovered ? 0 : 50, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="bg-white text-[#0D2B3E] px-6 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold"
        >
          View Collection
        </motion.div>
      </div>
    </div>
  )
}

// Main Services Component
const Services = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const [selectedService, setSelectedService] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const stats = [
    { value: '25+', label: 'Years Excellence' },
    { value: '350+', label: 'Projects Delivered' },
    { value: '85+', label: 'Expert Engineers' },
    { value: '98%', label: 'Client Satisfaction' },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleServiceClick = (service) => {
    setSelectedService(service)
    setModalOpen(true)
  }

  return (
    <section ref={sectionRef} id="expertise" className="bg-[#F8FAFC] py-24 md:py-32 relative">
      <div className="max-w-[1700px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-20 md:mb-32 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="w-12 h-[1px] bg-[#E8651A] opacity-30" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#E8651A]">
              Our Expertise
            </span>
            <span className="w-12 h-[1px] bg-[#E8651A] opacity-30" />
          </motion.div>
          
          <h2
            ref={titleRef}
            className="font-black text-[12vw] md:text-[8vw] uppercase tracking-tighter leading-[0.85] text-[#0D2B3E]"
          >
            Capabilities
          </h2>
        </div>

        {/* Services Staggered Layout */}
        <div className="flex flex-col">
          {SERVICES.map((service, index) => (
            <ServiceBlock
              key={service.id}
              service={service}
              index={index}
              onClick={() => handleServiceClick(service)}
            />
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div style={{ borderTop: '1px solid rgba(13, 43, 62, 0.08)', paddingTop: 60 }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}>
              <span style={{
                padding: '6px 20px',
                borderRadius: 40,
                background: 'rgba(232, 101, 26, 0.08)',
                color: '#E8651A',
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}>
                Trusted by Industry Leaders
              </span>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  style={{ textAlign: 'center' }}
                >
                  <div style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: 48,
                    fontWeight: 400,
                    background: 'linear-gradient(135deg, #0D2B3E, #E8651A)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: 8,
                  }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#5C7A8C' }}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 md:gap-10 mt-14 pt-10 border-t border-[rgba(13,43,62,0.06)]"
        >
          {['ISO 9001:2025', 'PMI Registered', 'LEED Accredited', 'Safety Certified'].map((cert, i) => (
            <span key={i} style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.1em', color: '#5C7A8C' }}>
              {cert}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {modalOpen && (
          <ServiceDetailModal
            service={selectedService}
            onClose={() => setModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

export default Services
