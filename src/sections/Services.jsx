import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    id: '01',
    title: 'Residential Projects',
    category: 'PMC Services',
    tagline: 'Villas, Bungalows, and Luxury Residential Developments',
    description: 'Comprehensive project management for residential developments, ensuring quality execution from concept to handover.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop',
    icon: '🏠',
    accent: '#E8651A',
    stats: [
      { label: 'Quality Control', value: '100%' },
      { label: 'Timely Delivery', value: '98%' },
    ],
    overviewList: [
      'Villas & Bungalows',
      'Luxury Apartments',
      'Residential Buildings',
      'Township Developments',
      'Renovation & Redevelopment Projects'
    ],
  },
  {
    id: '02',
    title: 'Commercial Projects',
    category: 'PMC Services',
    tagline: 'Office Buildings, Retail Spaces, and Hospitality',
    description: 'Expert oversight for commercial constructions, maximizing value, optimizing timelines, and ensuring adherence to the highest standards.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
    icon: '🏢',
    accent: '#0D2B3E',
    stats: [
      { label: 'Budget Adherence', value: '97%' },
      { label: 'Client ROI', value: 'High' },
    ],
    overviewList: [
      'Office Buildings',
      'Retail Showrooms',
      'Shopping Complexes',
      'Hospitality Projects',
      'Institutional Buildings'
    ],
  },
  {
    id: '03',
    title: 'Interior Fit-Out',
    category: 'PMC Services',
    tagline: 'Corporate, Retail, and Hospitality Interiors',
    description: 'End-to-end turnkey interior execution and fit-out management creating functional and aesthetic spaces.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop',
    icon: '✨',
    accent: '#E8651A',
    stats: [
      { label: 'Design Fidelity', value: '100%' },
      { label: 'Material Quality', value: 'Premium' },
    ],
    overviewList: [
      'Residential Interiors',
      'Corporate Offices',
      'Retail & Commercial Interiors',
      'Hospitality Interiors',
      'Turnkey Interior Execution'
    ],
  },
  {
    id: '04',
    title: 'Civil & Structural',
    category: 'PMC Services',
    tagline: 'RCC Buildings, Industrial, and Infrastructure',
    description: 'Robust civil and structural project management, ensuring structural integrity, safety, and compliance.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop',
    icon: '🏗️',
    accent: '#0D2B3E',
    stats: [
      { label: 'Safety Record', value: 'Zero LTI' },
      { label: 'Compliance', value: '100%' },
    ],
    overviewList: [
      'RCC Buildings',
      'Industrial Structures',
      'Warehouses',
      'Factory Buildings',
      'Infrastructure Development Works'
    ],
  },
  {
    id: '05',
    title: 'PEB Projects',
    category: 'PMC Services',
    tagline: 'Pre-Engineered Building Solutions',
    description: 'Specialized management for Pre-Engineered Buildings, driving rapid deployment and cost-effective structural solutions.',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=2072&auto=format&fit=crop',
    icon: '🏭',
    accent: '#E8651A',
    stats: [
      { label: 'Speed of Erection', value: 'Fast' },
      { label: 'Cost Efficiency', value: 'Optimal' },
    ],
    overviewList: [
      'Industrial Sheds',
      'Warehouses',
      'Logistics Parks',
      'Manufacturing Facilities',
      'Commercial PEB Structures'
    ],
  },
  {
    id: '06',
    title: 'Turnkey Projects',
    category: 'PMC Services',
    tagline: 'Single Point of Accountability from Concept to Handover',
    description: 'Comprehensive turnkey management bridging design, procurement, construction, and commissioning.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1920&auto=format&fit=crop',
    icon: '🔑',
    accent: '#0D2B3E',
    stats: [
      { label: 'Coordination', value: 'Seamless' },
      { label: 'Accountability', value: '100%' },
    ],
    overviewList: [
      'Design Coordination',
      'Procurement Management',
      'Construction Management',
      'Interior Fit-Out Management',
      'Testing, Commissioning & Handover'
    ],
  }
];

const PMC_SCOPE = [
  {
    title: '1. Project Planning & Management',
    items: ['Project scheduling and milestone planning', 'Resource planning and deployment', 'Project execution strategy development', 'Risk assessment and mitigation planning', 'Progress monitoring and control', 'Stakeholder coordination and management']
  },
  {
    title: '2. Site Execution Management',
    desc: 'Dedicated engineering professionals ensure proper supervision and execution at every stage.',
    items: ['Daily site supervision', 'Monitoring execution activities', 'Contractor and labour management', 'Work sequencing and coordination', 'Compliance with approved drawings', 'Productivity monitoring', 'Site issue identification and resolution']
  },
  {
    title: '3. Technical & Engineering Support',
    items: ['Drawing review and coordination', 'Structural and architectural coordination', 'MEP coordination', 'Technical clarifications and approvals', 'Shop drawing review', 'Method statement review', 'Value engineering recommendations']
  },
  {
    title: '4. Procurement & Vendor Management',
    items: ['Vendor identification and evaluation', 'Quotation comparison and analysis', 'Procurement planning', 'Material approval process', 'Delivery tracking and monitoring', 'Vendor performance evaluation', 'Contract and work order coordination']
  },
  {
    title: '5. Quality Assurance & Quality Control',
    desc: 'A systematic quality management approach is implemented throughout the project lifecycle.',
    items: ['Material inspection and approval', 'Workmanship quality checks', 'Stage-wise inspections', 'Mock-up inspections', 'Snag identification and rectification', 'Quality documentation', 'Compliance with approved specifications']
  },
  {
    title: '6. Cost Management & Financial Control',
    items: ['BOQ verification and review', 'Budget planning and monitoring', 'Cost tracking and reporting', 'Contractor bill verification', 'Rate analysis', 'Variation management', 'Cost optimization recommendations', 'Payment certification support']
  },
  {
    title: '7. Time Management & Schedule Control',
    items: ['Baseline schedule preparation', 'Progress tracking', 'Delay analysis', 'Recovery planning', 'Critical activity monitoring', 'Weekly and monthly review meetings']
  },
  {
    title: '8. Safety Management',
    items: ['Safety monitoring and compliance', 'Site safety inspections', 'Risk identification', 'Contractor safety coordination', 'Incident reporting and corrective actions']
  },
  {
    title: '9. Documentation & Reporting',
    items: ['Daily Progress Reports (DPR)', 'Weekly Progress Reports (WPR)', 'Monthly Progress Reports (MPR)', 'Material Tracking Reports', 'Quality Inspection Reports', 'Billing & Cost Reports', 'Meeting Minutes (MOM)', 'Project Documentation Management']
  },
  {
    title: '10. Testing, Commissioning & Handover',
    items: ['Final inspections', 'Snag list preparation', 'Snag closure monitoring', 'Testing and commissioning coordination', 'As-built documentation review', 'Final handover assistance', 'Defect Liability Period (DLP) support']
  }
];

const KEY_DELIVERABLES = [
  'Dedicated Project Manager',
  'Site Engineers & Supervisory Team',
  'Procurement & Vendor Coordination',
  'Cost Monitoring & Budget Control',
  'BOQ & Billing Verification & documentations',
  'Quality Assurance & Quality Control',
  'Progress Monitoring & Reporting',
  'Technical Coordination',
  'Contractor Management',
  'Safety Monitoring',
  'Snagging & Handover Support',
  'End-to-End Project Management'
];

const WHY_CHOOSE_US = [
  { title: 'Engineering-Driven Approach', desc: 'Projects managed by experienced engineering professionals with strong technical expertise.' },
  { title: 'Single Point of Accountability', desc: 'One dedicated team coordinating all project stakeholders from inception to completion.' },
  { title: 'Quality-Focused Execution', desc: 'Continuous monitoring to achieve superior construction and finishing standards.' },
  { title: 'Cost & Schedule Optimization', desc: 'Focused management to reduce delays, control costs, and improve efficiency.' },
  { title: 'Strong Vendor & Contractor Network', desc: 'Access to reliable contractors, agencies, suppliers, and specialist consultants.' },
  { title: 'Transparent Reporting', desc: 'Regular project updates, progress reports, financial tracking, and quality reports.' },
  { title: 'Client-Centric Project Delivery', desc: 'Every decision is aligned with the client\'s objectives, quality expectations, timelines, and budget.' }
];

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
          {['overview', 'scope of services', 'why choose us'].map((tab) => (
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
                    Sector Overview
                  </h4>
                  <p style={{ fontSize: 16, lineHeight: 1.8, color: 'rgba(237, 232, 223, 0.65)', marginBottom: 32 }}>
                    {service.description}
                  </p>
                  <h4 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', marginBottom: 20 }}>
                    Focus Areas
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {service.overviewList.map((feature, i) => (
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
                  <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(237, 232, 223, 0.06)', borderRadius: 16, padding: 24, marginBottom: 24 }}>
                    <h4 style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', marginBottom: 20 }}>
                      Key Deliverables
                    </h4>
                    <ul style={{ margin: 0, paddingLeft: 20, color: 'rgba(237, 232, 223, 0.6)', fontSize: 14, lineHeight: 2 }}>
                      {KEY_DELIVERABLES.slice(0, 6).map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'scope of services' && (
              <div>
                <h4 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', marginBottom: 24 }}>
                  Comprehensive PMC Scope
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {PMC_SCOPE.map((scope, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      style={{ 
                        background: 'rgba(255, 255, 255, 0.01)', 
                        border: '1px solid rgba(237, 232, 223, 0.06)', 
                        borderRadius: 16, 
                        padding: 24 
                      }}
                    >
                      <h5 style={{ fontSize: 16, fontWeight: 500, color: '#EDE8DF', marginBottom: 12 }}>{scope.title}</h5>
                      {scope.desc && (
                        <p style={{ fontSize: 13, color: 'rgba(237, 232, 223, 0.5)', marginBottom: 16, fontStyle: 'italic' }}>
                          {scope.desc}
                        </p>
                      )}
                      <ul style={{ margin: 0, paddingLeft: 20, color: 'rgba(237, 232, 223, 0.6)', fontSize: 14, lineHeight: 1.8 }}>
                        {scope.items.map((item, j) => (
                          <li key={j}>{item}</li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'why choose us' && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', marginBottom: 24 }}>
                      The Roovanta Advantage
                    </h4>
                    <div className="flex flex-col gap-6">
                      {WHY_CHOOSE_US.map((reason, i) => (
                        <motion.div 
                          key={i} 
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.08 }}
                          style={{ 
                            paddingBottom: i < WHY_CHOOSE_US.length - 1 ? 24 : 0, 
                            borderBottom: i < WHY_CHOOSE_US.length - 1 ? '1px solid rgba(237, 232, 223, 0.06)' : 'none' 
                          }}
                        >
                          <h5 style={{ fontSize: 16, fontWeight: 500, color: service.accent, marginBottom: 8 }}>{reason.title}</h5>
                          <p style={{ fontSize: 14, color: 'rgba(237, 232, 223, 0.5)', margin: 0 }}>{reason.desc}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(237, 232, 223, 0.06)', borderRadius: 16, padding: 32, position: 'sticky', top: 24 }}>
                      <h4 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', marginBottom: 24 }}>
                        All Key Deliverables
                      </h4>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 14 }}>
                        {KEY_DELIVERABLES.map((feature, i) => (
                          <div 
                            key={i} 
                            style={{ display: 'flex', alignItems: 'center', gap: 12 }}
                          >
                            <div style={{ width: 16, height: 16, borderRadius: '50%', background: 'rgba(232, 101, 26, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                              <div style={{ width: 6, height: 6, borderRadius: '50%', background: service.accent }} />
                            </div>
                            <span style={{ fontSize: 14, color: 'rgba(237, 232, 223, 0.7)' }}>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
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
            Engage Our Team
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
              className="text-[14vw] md:text-[8vw] font-black uppercase tracking-tighter"
              style={{ lineHeight: 0.85 }}
           >
              {service.title.split(' ')[0]}
           </motion.h3>
        </div>
        {service.title.split(' ').slice(1).join(' ') && (
          <div style={{ overflow: 'hidden' }}>
             <motion.h3
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="text-[14vw] md:text-[8vw] font-black uppercase tracking-tighter"
                style={{ lineHeight: 0.85 }}
             >
                {service.title.split(' ').slice(1).join(' ')}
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
          View Scope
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
              PMC Services
            </span>
            <span className="w-12 h-[1px] bg-[#E8651A] opacity-30" />
          </motion.div>
          
          <h2
            ref={titleRef}
            className="font-black text-[12vw] md:text-[8vw] uppercase tracking-tighter leading-[0.85] text-[#0D2B3E] mb-10"
          >
            Capabilities
          </h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-3xl text-lg md:text-xl text-[#5C7A8C] leading-relaxed"
          >
            We provide comprehensive Project Management Consultancy (PMC) services. Our approach combines technical expertise, project planning, execution management, quality assurance, procurement coordination, and financial control to ensure successful project delivery. 
            <br/><br/>
            From concept to completion, we provide a single-point management solution.
          </motion.p>
        </div>

        {/* Services Staggered Layout */}
        <div className="flex flex-col mt-16">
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