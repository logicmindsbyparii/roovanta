import { useState, useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'

// Register GSAP plugin outside component to avoid multiple registrations
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const PROJECTS = [
  {
    id: '01',
    name: 'Trampoline Park & Game Zone',
    category: 'Leisure & Entertainment',
    location: 'Vesu, Surat',
    year: 'Recent',
    client: 'Private',
    tagline: 'India\'s Biggest Trampoline Park',
    description: 'A massive 1,15,000 sq.ft. entertainment and game zone facility, recognized as the largest in India.',
    fullDescription: 'This landmark project involved end-to-end Project Management for India\'s largest Trampoline Park and Game Zone. Spanning 1,15,000 sq.ft. in Vesu, Surat, the facility required specialized structural engineering and safety implementations to accommodate high-impact zones, extensive HVAC systems, and dynamic lighting. Roovanta ensured rigorous quality control and timely delivery for this unique entertainment venue.',
    image: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?w=1920&auto=format&fit=crop&q=90',
    gallery: [
      'https://images.unsplash.com/photo-1511886929837-354d827aae26?w=1200&auto=format&fit=crop&q=90',
      'https://images.unsplash.com/photo-1576189569036-7c9802878d6e?w=1200&auto=format&fit=crop&q=90',
      'https://images.unsplash.com/photo-1605335198943-7f28ed6f78f8?w=1200&auto=format&fit=crop&q=90',
    ],
    features: [
      'Specialized Structural Safety',
      'Advanced HVAC Systems',
      'Dynamic Lighting',
      'High-Impact Flooring',
      'Acoustic Treatments',
      'Fire & Safety Compliance'
    ],
    stats: [
      { label: 'Area', value: '1.15L sq.ft' },
      { label: 'Type', value: 'Commercial' },
      { label: 'Scale', value: 'Largest in India' }
    ],
    specifications: [
      { label: 'Location', value: 'Vesu, Surat' },
      { label: 'Scope', value: 'End-to-End PMC' },
      { label: 'Status', value: 'Completed' },
      { label: 'Structure', value: 'Steel & RCC' }
    ],
    accent: '#E8651A',
  },
  {
    id: '02',
    name: 'Virtuous Retail',
    category: 'Retail & Commercial',
    location: 'Surat',
    year: '2013-2016',
    client: 'Virtuous Retail',
    tagline: 'Award-Winning Shopping Centre',
    description: 'A premium retail shopping centre that has won multiple national and international awards for excellence in real estate.',
    fullDescription: 'As Associate/Developer, Roovanta was instrumental in the realization of Virtuous Retail. This shopping centre has been recognized widely, winning the CNBC Awaaz Real Estate Award, Indian Shopping Centre Award, and CMO Asia Awards over consecutive years. The project showcases exceptional project management in retail space development, focusing on footfall dynamics, aesthetic appeal, and commercial viability.',
    image: 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=1920&auto=format&fit=crop&q=90',
    gallery: [
      'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=1200&auto=format&fit=crop&q=90',
      'https://images.unsplash.com/photo-1555529733-0e670560f7e1?w=1200&auto=format&fit=crop&q=90',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format&fit=crop&q=90',
    ],
    features: [
      'Award-Winning Design',
      'Optimized Retail Layout',
      'High-Footfall Planning',
      'Premium Finishes',
      'Advanced MEP Systems',
      'Sustainable Practices'
    ],
    stats: [
      { label: 'Awards', value: '7+' },
      { label: 'Role', value: 'Associate' },
      { label: 'Sector', value: 'Retail' }
    ],
    specifications: [
      { label: 'Accolades', value: 'CNBC Awaaz, CMO Asia' },
      { label: 'Project Type', value: 'Shopping Centre' },
      { label: 'Status', value: 'Completed' }
    ],
    accent: '#0D2B3E',
  },
  {
    id: '03',
    name: 'Vipassana Meditation Centre',
    category: 'Institutional',
    location: 'Uchchediya, Bharuch',
    year: 'Recent',
    client: 'Vipassana Trust',
    tagline: 'A Sanctuary of Peace',
    description: 'A sprawling 1,50,000 sq.ft. meditation and spiritual retreat center designed for tranquility and large-scale gatherings.',
    fullDescription: 'The Vipassana Centre in Bharuch is a monumental 1,50,000 sq.ft. institutional project. Roovanta Consulting Engineers provided comprehensive PMC services to deliver this spiritual sanctuary. The project required meticulous planning for silent zones, residential quarters, large meditation halls, and eco-friendly landscaping, ensuring a harmonious blend of built environment with nature.',
    image: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=1920&auto=format&fit=crop&q=90',
    gallery: [
      'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=1200&auto=format&fit=crop&q=90',
      'https://images.unsplash.com/photo-1600607688969-a5bfcd64bd40?w=1200&auto=format&fit=crop&q=90',
    ],
    features: [
      'Large Meditation Halls',
      'Residential Quarters',
      'Tranquil Landscaping',
      'Acoustic Isolation',
      'Eco-friendly Design',
      'Mass Catering Facilities'
    ],
    stats: [
      { label: 'Area', value: '1.5L sq.ft' },
      { label: 'Type', value: 'Institutional' },
      { label: 'Role', value: 'PMC' }
    ],
    specifications: [
      { label: 'Location', value: 'Uchchediya, Bharuch' },
      { label: 'Focus', value: 'Spiritual Centre' },
      { label: 'Status', value: 'Completed' }
    ],
    accent: '#2A6F8F',
  },
  {
    id: '04',
    name: 'Multispeciality Hospital',
    category: 'Healthcare',
    location: 'Adajan, Surat',
    year: 'Recent',
    client: 'Private Healthcare',
    tagline: 'Engineering Healthcare Excellence',
    description: 'A state-of-the-art 1,40,000 sq.ft. multispeciality hospital requiring complex MEP and medical infrastructure coordination.',
    fullDescription: 'Executing a 1,40,000 sq.ft. hospital demands absolute precision. Roovanta managed the complete lifecycle of this multispeciality hospital in Adajan, Surat. The scope involved strict adherence to healthcare regulations, specialized HVAC for operation theaters, medical gas pipeline integration, and robust structural engineering to support heavy medical equipment.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&auto=format&fit=crop&q=90',
    gallery: [
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&auto=format&fit=crop&q=90',
      'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1200&auto=format&fit=crop&q=90',
    ],
    features: [
      'Operation Theater HVAC',
      'Medical Gas Integration',
      'Heavy Equipment Structural Support',
      'Infection Control Materials',
      '24/7 Power Backup Systems',
      'Patient-centric Flow'
    ],
    stats: [
      { label: 'Area', value: '1.4L sq.ft' },
      { label: 'Sector', value: 'Healthcare' },
      { label: 'Location', value: 'Adajan' }
    ],
    specifications: [
      { label: 'Project Type', value: 'Hospital' },
      { label: 'Complexity', value: 'High' },
      { label: 'Scope', value: 'Civil & MEP PMC' }
    ],
    accent: '#C4450C',
  },
  {
    id: '05',
    name: 'Toyota & Mahindra Showroom',
    category: 'Commercial & PEB',
    location: 'Adajan, Surat',
    year: 'Recent',
    client: 'Auto Dealerships',
    tagline: 'Automotive Retail & Workshop',
    description: 'A combined 1,15,000 sq.ft. showroom and workshop facility utilizing Pre-Engineered Building (PEB) technology.',
    fullDescription: 'This expansive 1,15,000 sq.ft. facility houses both Toyota and Mahindra showrooms along with their service workshops. Roovanta utilized PEB (Pre-Engineered Building) solutions to ensure rapid construction while maintaining large column-free spans necessary for automotive display and servicing. The project highlights our expertise in hybrid commercial-industrial structures.',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1920&auto=format&fit=crop&q=90',
    gallery: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop&q=90',
      'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=1200&auto=format&fit=crop&q=90',
    ],
    features: [
      'PEB Structure',
      'Large Column-Free Spans',
      'High-Load Workshop Floors',
      'Premium Showroom Interiors',
      'Integrated Service Bays',
      'Fast-Track Execution'
    ],
    stats: [
      { label: 'Area', value: '1.15L sq.ft' },
      { label: 'Type', value: 'PEB & Retail' },
      { label: 'Speed', value: 'Fast-Track' }
    ],
    specifications: [
      { label: 'Location', value: 'Adajan, Surat' },
      { label: 'Brands', value: 'Toyota & Mahindra' },
      { label: 'Structure', value: 'PEB Shed' }
    ],
    accent: '#5C7A8C',
  },
  {
    id: '06',
    name: 'Theme Park',
    category: 'Leisure',
    location: 'Surat',
    year: 'Recent',
    client: 'Andheshwar Mahadev Trust',
    tagline: 'Record-Breaking Delivery',
    description: 'A 50,000 sq.ft. theme park constructed in a record time of just 5 months.',
    fullDescription: 'Working as the In-House Consultant for the Andheshwar Mahadev Trust, Roovanta delivered this 50,000 sq.ft. theme park project in an astonishing 5 months. The rapid execution required flawless procurement planning, parallel site activities, and exceptional vendor management, cementing our long-term relationship with the trust.',
    image: 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=1920&auto=format&fit=crop&q=90',
    gallery: [
      'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=1200&auto=format&fit=crop&q=90',
      'https://images.unsplash.com/photo-1505993597083-3bab85688506?w=1200&auto=format&fit=crop&q=90',
    ],
    features: [
      'Ultra Fast-Track Execution',
      'Amusement Infrastructure',
      'Landscaping',
      'Public Safety Systems',
      'Ticketing & Crowd Control Layout'
    ],
    stats: [
      { label: 'Area', value: '50K sq.ft' },
      { label: 'Time', value: '5 Months' },
      { label: 'Client', value: 'Trust' }
    ],
    specifications: [
      { label: 'Record', value: '5-month completion' },
      { label: 'Role', value: 'In-House Consultant' },
      { label: 'Sector', value: 'Entertainment' }
    ],
    accent: '#E8651A',
  },
  {
    id: '07',
    name: 'Ultra Luxurious Villa',
    category: 'Luxury Residential',
    location: 'VIP Road, Surat',
    year: 'Recent',
    client: 'Private Client',
    tagline: 'The Pinnacle of Residential Luxury',
    description: 'An expansive 50,000 sq.ft. ultra-luxurious private villa showcasing bespoke architecture and premium finishes.',
    fullDescription: 'This 50,000 sq.ft. private residence on VIP Road stands as a testament to Roovanta\'s capability in the ultra-luxury segment. The project involved managing intricate architectural details, sourcing premium global materials, and integrating advanced home automation. Quality assurance was paramount to deliver a flawless finish worthy of the scale.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&auto=format&fit=crop&q=90',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop&q=90',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&auto=format&fit=crop&q=90',
    ],
    features: [
      'Bespoke Architecture',
      'Imported Premium Materials',
      'Smart Home Automation',
      'Private Landscaping',
      'Custom Interior Fit-outs',
      'High-End Security'
    ],
    stats: [
      { label: 'Area', value: '50K sq.ft' },
      { label: 'Segment', value: 'Ultra Luxury' },
      { label: 'Location', value: 'VIP Road' }
    ],
    specifications: [
      { label: 'Type', value: 'Private Villa' },
      { label: 'Scope', value: 'Turnkey PMC' },
      { label: 'Quality', value: 'Premium Grade' }
    ],
    accent: '#0D2B3E',
  },
  {
    id: '08',
    name: 'Factory Campus',
    category: 'Industrial',
    location: 'Kosamba',
    year: 'Recent',
    client: 'Manufacturing Sector',
    tagline: 'Massive Scale Industrial Hub',
    description: 'A 2,00,000 sq.ft. factory campus utilizing heavy-duty PEB structures for streamlined manufacturing.',
    fullDescription: 'Roovanta managed the end-to-end delivery of this 2,00,000 sq.ft. factory campus in Kosamba. The project utilized large-scale Pre-Engineered Building (PEB) frameworks to ensure rapid deployment and robust structural integrity. The campus includes manufacturing floors, logistics bays, and administrative blocks, optimized for industrial efficiency.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&auto=format&fit=crop&q=90',
    gallery: [
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&auto=format&fit=crop&q=90',
      'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=1200&auto=format&fit=crop&q=90',
    ],
    features: [
      'Heavy-Duty PEB Structure',
      'Industrial Flooring',
      'Logistics & Loading Bays',
      'High-Capacity Utilities',
      'Worker Safety Compliance',
      'Administrative Block'
    ],
    stats: [
      { label: 'Area', value: '2.0L sq.ft' },
      { label: 'Type', value: 'Industrial PEB' },
      { label: 'Location', value: 'Kosamba' }
    ],
    specifications: [
      { label: 'Structure', value: 'PEB & RCC' },
      { label: 'Use Case', value: 'Manufacturing' },
      { label: 'Scale', value: 'Massive' }
    ],
    accent: '#2A6F8F',
  },
]

// Detail Modal Component - Details First, Gallery Secondary
const ProjectDetailModal = ({ project, onClose }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  if (!project) return null

  // Keyboard navigation and modal scroll lock
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false)
        } else {
          onClose()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxOpen, onClose])

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        data-lenis-prevent="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          background: '#060608',
          overflowY: 'auto',
          overflowX: 'hidden',
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            padding: '32px 24px 60px',
            minHeight: '100vh',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'fixed',
              top: 20,
              right: 20,
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: '1px solid rgba(237, 232, 223, 0.18)',
              background: 'rgba(6, 6, 8, 0.8)',
              backdropFilter: 'blur(8px)',
              color: '#EDE8DF',
              fontSize: 22,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.25s ease',
              zIndex: 101,
            }}
            className="nav-btn"
          >
            ×
          </button>

          {/* Header */}
          <div style={{ marginBottom: 32, paddingRight: 50 }}>
            <div
              style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: project.accent,
                marginBottom: 12,
              }}
            >
              {project.category}
            </div>
            <h2
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: 'clamp(32px, 5vw, 56px)',
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                color: '#EDE8DF',
                margin: '0 0 12px',
              }}
            >
              {project.name}
            </h2>
            <p
              style={{
                fontFamily: 'Georgia, serif',
                fontStyle: 'italic',
                fontSize: 16,
                color: 'rgba(237, 232, 223, 0.4)',
                margin: 0,
              }}
            >
              "{project.tagline}"
            </p>
          </div>

          {/* Project Info Bar - Quick Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: 16,
            marginBottom: 32,
            padding: 20,
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(237, 232, 223, 0.06)',
            borderRadius: 16,
          }}>
            {[
              ['Client', project.client],
              ['Location', project.location],
              ['Year', project.year],
              ...project.stats.map(s => [s.label, s.value])
            ].slice(0, 4).map(([label, value], i) => (
              <div key={i}>
                <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(237, 232, 223, 0.35)', marginBottom: 4 }}>
                  {label}
                </div>
                <div style={{ fontSize: 16, fontFamily: 'Georgia, serif', color: '#EDE8DF' }}>
                  {value}
                </div>
              </div>
            ))}
          </div>

          {/* Gallery Preview - Compact */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <h4 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', margin: 0 }}>
                Project Gallery ({project.gallery.length} images)
              </h4>
              <button
                onClick={() => {
                  setCurrentImageIndex(0)
                  setLightboxOpen(true)
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: project.accent,
                  fontSize: 11,
                  fontWeight: 500,
                  cursor: 'pointer',
                  padding: '6px 14px',
                  borderRadius: 20,
                  border: `1px solid ${project.accent}40`,
                  transition: 'all 0.25s ease',
                }}
                className="nav-btn"
              >
                View All →
              </button>
            </div>
            <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8 }}>
              {project.gallery.slice(0, 4).map((img, i) => (
                <div
                  key={i}
                  onClick={() => {
                    setCurrentImageIndex(i)
                    setLightboxOpen(true)
                  }}
                  style={{
                    width: 160,
                    height: 110,
                    borderRadius: 10,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    flexShrink: 0,
                    position: 'relative',
                  }}
                >
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  {i === 3 && project.gallery.length > 4 && (
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(6, 6, 8, 0.7)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#EDE8DF',
                      fontSize: 20,
                      fontWeight: 600,
                    }}>
                      +{project.gallery.length - 4}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Full Description */}
          <div style={{ marginBottom: 32 }}>
            <h4 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', marginBottom: 16 }}>
              About the Project
            </h4>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: 'rgba(237, 232, 223, 0.65)', margin: 0 }}>
              {project.fullDescription}
            </p>
          </div>

          {/* All Stats Grid */}
          <div style={{ marginBottom: 32 }}>
            <h4 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', marginBottom: 20 }}>
              Key Statistics
            </h4>
            <div className="grid grid-cols-3 gap-4">
              {project.stats.map((stat, i) => (
                <div key={i} style={{ paddingBottom: 16, borderBottom: '1px solid rgba(237, 232, 223, 0.06)' }}>
                  <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(237, 232, 223, 0.35)', marginBottom: 6 }}>
                    {stat.label}
                  </div>
                  <div style={{ fontSize: 28, fontFamily: 'Georgia, serif', color: project.accent }}>
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Features Grid */}
          <div style={{ marginBottom: 32 }}>
            <h4 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', marginBottom: 20 }}>
              Key Features & Amenities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feature, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: project.accent, flexShrink: 0 }} />
                  <span style={{ fontSize: 14, color: 'rgba(237, 232, 223, 0.7)' }}>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Specifications */}
          <div style={{ marginBottom: 40 }}>
            <h4 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EDE8DF', marginBottom: 20 }}>
              Technical Specifications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.specifications.map((spec, i) => (
                <div key={i} style={{ paddingBottom: 14, borderBottom: '1px solid rgba(237, 232, 223, 0.06)' }}>
                  <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(237, 232, 223, 0.35)', marginBottom: 4 }}>
                    {spec.label}
                  </div>
                  <div style={{ fontSize: 18, fontFamily: 'Georgia, serif', color: '#EDE8DF' }}>{spec.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
            <button
              style={{
                background: project.accent,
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
                width: '100%',
                maxWidth: 400,
              }}
              className="explore-btn"
            >
              Inquire About This Project
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Fullscreen Lightbox - Separate from main modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 200,
              background: '#000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onClick={() => setLightboxOpen(false)}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              style={{
                position: 'fixed',
                top: 20,
                right: 20,
                width: 44,
                height: 44,
                borderRadius: '50%',
                border: '1px solid rgba(237, 232, 223, 0.18)',
                background: 'rgba(6, 6, 8, 0.8)',
                backdropFilter: 'blur(8px)',
                color: '#EDE8DF',
                fontSize: 22,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.25s ease',
                zIndex: 201,
              }}
              className="nav-btn"
            >
              ×
            </button>

            <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImageIndex}
                  src={project.gallery[currentImageIndex]}
                  alt=""
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    maxWidth: '90%',
                    maxHeight: '85vh',
                    objectFit: 'contain',
                  }}
                  onClick={(e) => e.stopPropagation()}
                />
              </AnimatePresence>

              {project.gallery.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setCurrentImageIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length)
                    }}
                    style={{
                      position: 'absolute',
                      left: 20,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      border: '1px solid rgba(237, 232, 223, 0.18)',
                      background: 'rgba(6, 6, 8, 0.6)',
                      backdropFilter: 'blur(8px)',
                      color: '#EDE8DF',
                      fontSize: 24,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    className="nav-btn"
                  >
                    ←
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setCurrentImageIndex((prev) => (prev + 1) % project.gallery.length)
                    }}
                    style={{
                      position: 'absolute',
                      right: 20,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      border: '1px solid rgba(237, 232, 223, 0.18)',
                      background: 'rgba(6, 6, 8, 0.6)',
                      backdropFilter: 'blur(8px)',
                      color: '#EDE8DF',
                      fontSize: 24,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    className="nav-btn"
                  >
                    →
                  </button>
                </>
              )}

              <div
                style={{
                  position: 'absolute',
                  bottom: 20,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  padding: '8px 18px',
                  borderRadius: 30,
                  background: 'rgba(6, 6, 8, 0.7)',
                  backdropFilter: 'blur(8px)',
                  color: '#EDE8DF',
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                {currentImageIndex + 1} / {project.gallery.length}
              </div>

              <div
                style={{
                  position: 'absolute',
                  bottom: 80,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  gap: 6,
                  padding: '8px 12px',
                  borderRadius: 40,
                  background: 'rgba(6, 6, 8, 0.6)',
                  backdropFilter: 'blur(8px)',
                  maxWidth: '90%',
                  overflowX: 'auto',
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {project.gallery.map((img, i) => (
                  <div
                    key={i}
                    onClick={() => setCurrentImageIndex(i)}
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: 6,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      flexShrink: 0,
                      border: i === currentImageIndex ? `2px solid ${project.accent}` : '2px solid transparent',
                      opacity: i === currentImageIndex ? 1 : 0.5,
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// Main Projects Component
const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [displayIndex, setDisplayIndex] = useState(0)
  const [opacity, setOpacity] = useState(1)
  const [animationKey, setAnimationKey] = useState(0)
  const [cursorVisible, setCursorVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  
  const heroRef = useRef(null)
  const cursorDotRef = useRef(null)
  const cursorRingRef = useRef(null)
  const bgRef = useRef(null)
  const isTransitioning = useRef(false)
  const currentIndexRef = useRef(0)
  const sectionRef = useRef(null)

  const colors = {
    dark: '#060608',
    light: '#EDE8DF',
  }

  const navigateTo = useCallback((nextIndex) => {
    if (isTransitioning.current || nextIndex === currentIndexRef.current) return
    
    isTransitioning.current = true
    setCurrentIndex(nextIndex)
    currentIndexRef.current = nextIndex
    setOpacity(0)
    
    setTimeout(() => {
      setDisplayIndex(nextIndex)
      setAnimationKey(k => k + 1)
      setOpacity(1)
      isTransitioning.current = false
    }, 520)
  }, [])

  useEffect(() => {
    if (!isVisible || modalOpen) return
    const interval = setInterval(() => {
      navigateTo((currentIndexRef.current + 1) % PROJECTS.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [isVisible, navigateTo, modalOpen])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    
    // Set initial centering for GSAP
    if (cursorDotRef.current && cursorRingRef.current) {
      gsap.set([cursorDotRef.current, cursorRingRef.current], { xPercent: -50, yPercent: -50 })
    }
    
    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      
      setCursorVisible(true)
      
      if (cursorDotRef.current) {
        gsap.to(cursorDotRef.current, { x, y, duration: 0.1, ease: 'power2.out' })
      }
      if (cursorRingRef.current) {
        gsap.to(cursorRingRef.current, { x, y, duration: 0.3, ease: 'power3.out' })
      }
      
      if (bgRef.current) {
        const px = (x / rect.width - 0.5) * -14
        const py = (y / rect.height - 0.5) * -8
        gsap.to(bgRef.current, { x: px, y: py, duration: 0.8, ease: 'power2.out' })
      }
    }
    
    const handleMouseLeave = () => {
      setCursorVisible(false)
    }
    
    el.addEventListener('mousemove', handleMouseMove)
    el.addEventListener('mouseleave', handleMouseLeave)
    
    return () => {
      el.removeEventListener('mousemove', handleMouseMove)
      el.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isVisible || modalOpen) return
      if (e.key === 'ArrowRight') {
        navigateTo((currentIndexRef.current + 1) % PROJECTS.length)
      }
      if (e.key === 'ArrowLeft') {
        navigateTo((currentIndexRef.current - 1 + PROJECTS.length) % PROJECTS.length)
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isVisible, navigateTo, modalOpen])

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 780)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      })
    })
    return () => ctx.revert()
  }, [])

  const handleExploreClick = (project) => {
    setSelectedProject(project)
    setModalOpen(true)
  }

  const currentProject = PROJECTS[displayIndex]

  const NavigationButton = ({ direction }) => (
    <button
      onClick={(e) => {
        e.stopPropagation()
        const next = direction === 'next' 
          ? (currentIndex + 1) % PROJECTS.length 
          : (currentIndex - 1 + PROJECTS.length) % PROJECTS.length
        navigateTo(next)
      }}
      style={{
        width: 46,
        height: 46,
        borderRadius: '50%',
        border: '1px solid rgba(237, 232, 223, 0.18)',
        background: 'rgba(237, 232, 223, 0.04)',
        color: colors.light,
        fontSize: 20,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.25s ease',
        flexShrink: 0,
      }}
      className="nav-btn"
    >
      {direction === 'prev' ? '←' : '→'}
    </button>
  )

  return (
    <section ref={sectionRef} id="projects" style={{ background: colors.dark }}>
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes statIn {
          from { opacity: 0; transform: translateX(-18px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes dotPulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.3); opacity: 1; }
        }
        @keyframes progressShine {
          from { transform: translateX(-100%); }
          to { transform: translateX(400%); }
        }
        .nav-btn:hover {
          border-color: rgba(237, 232, 223, 0.55) !important;
          background: rgba(237, 232, 223, 0.07) !important;
        }
        .thumb:hover {
          opacity: 0.75 !important;
          transform: scale(1.04) translateY(-2px) !important;
        }
        .explore-btn:hover {
          opacity: 0.85 !important;
          transform: scale(1.02) !important;
        }
        .dot-nav:hover {
          background: rgba(237, 232, 223, 0.55) !important;
        }
      `}</style>

      <div
        ref={heroRef}
        onClick={() => handleExploreClick(currentProject)}
        style={{
          position: 'relative',
          height: isMobile ? '100svh' : '90vh',
          minHeight: 520,
          overflow: 'hidden',
          cursor: isMobile ? 'pointer' : 'none',
        }}
      >
        {!isMobile && (
          <>
            <div
              ref={cursorDotRef}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: currentProject.accent,
                pointerEvents: 'none',
                zIndex: 40,
                transition: 'background 0.35s ease',
                opacity: cursorVisible ? 1 : 0,
              }}
            />
            <div
              ref={cursorRingRef}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: 72,
                height: 72,
                borderRadius: '50%',
                border: `1.5px solid ${currentProject.accent}90`,
                background: `${currentProject.accent}18`,
                pointerEvents: 'none',
                zIndex: 39,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: cursorVisible ? 1 : 0,
                transition: 'opacity 0.3s ease, border-color 0.35s ease, background 0.35s ease',
              }}
            >
              <span style={{
                fontSize: 8,
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: currentProject.accent,
                marginTop: 10,
              }}>VIEW</span>
            </div>
          </>
        )}

        <div
          style={{
            position: 'absolute',
            inset: 0,
            transition: `opacity 0.52s ease`,
            opacity,
          }}
        >
          <div
            ref={bgRef}
            style={{
              position: 'absolute',
              inset: -20,
              backgroundImage: `url(${currentProject.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transform: `scale(1.07)`,
            }}
          />
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(108deg, rgba(6,6,8,0.93) 0%, rgba(6,6,8,0.58) 36%, rgba(6,6,8,0.26) 66%, rgba(6,6,8,0.72) 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(6,6,8,0.98) 0%, rgba(6,6,8,0.16) 44%, rgba(6,6,8,0.04) 100%)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            right: isMobile ? '3%' : '6%',
            top: '50%',
            transform: 'translateY(-55%)',
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: isMobile ? 110 : 'clamp(100px, 18vw, 240px)',
            fontWeight: 300,
            lineHeight: 1,
            letterSpacing: '-0.04em',
            color: 'rgba(237, 232, 223, 0.04)',
            pointerEvents: 'none',
            zIndex: 1,
            transition: 'opacity 0.5s ease',
            opacity,
          }}
        >
          {currentProject.id}
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 5,
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '148px 1fr 288px',
            gap: '0 36px',
            padding: isMobile ? '40px 24px 100px' : '48px 52px',
            transition: 'opacity 0.5s ease',
            opacity,
          }}
        >
          {!isMobile && (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div
                style={{
                  fontSize: 9,
                  fontWeight: 600,
                  letterSpacing: '0.26em',
                  textTransform: 'uppercase',
                  color: 'rgba(237, 232, 223, 0.36)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <span style={{ display: 'block', width: 22, height: 1, background: 'rgba(237, 232, 223, 0.36)' }} />
                Portfolio
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                {currentProject.stats.map((stat, i) => (
                  <div
                    key={`${animationKey}-stat-${i}`}
                    style={{
                      animation: `statIn 0.5s ease ${0.07 + i * 0.09}s both`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'Georgia, serif',
                        fontSize: 29,
                        fontWeight: 400,
                        color: colors.light,
                        lineHeight: 1,
                        marginBottom: 5,
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      style={{
                        fontSize: 8.5,
                        fontWeight: 600,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: 'rgba(237, 232, 223, 0.3)',
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: 8 }}>
            <div
              key={`category-${animationKey}`}
              style={{
                fontSize: 9.5,
                fontWeight: 600,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: currentProject.accent,
                marginBottom: 12,
                animation: 'slideUp 0.45s ease 0.04s both',
                transition: 'color 0.4s ease',
              }}
            >
              {currentProject.category}
            </div>
            <h2
              key={`title-${animationKey}`}
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: isMobile ? 44 : 'clamp(40px, 6vw, 84px)',
                fontWeight: 400,
                lineHeight: 0.92,
                letterSpacing: '-0.025em',
                color: colors.light,
                margin: '0 0 14px',
                maxWidth: 620,
                animation: 'slideUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) 0.08s both',
              }}
            >
              {currentProject.name}
            </h2>
            <p
              key={`tagline-${animationKey}`}
              style={{
                fontFamily: 'Georgia, serif',
                fontStyle: 'italic',
                fontSize: 15,
                color: 'rgba(237, 232, 223, 0.4)',
                margin: 0,
                animation: 'slideUp 0.5s ease 0.17s both',
              }}
            >
              "{currentProject.tagline}"
            </p>

            {isMobile && (
              <div style={{ display: 'flex', gap: 28, marginTop: 22 }}>
                {currentProject.stats.map((stat, i) => (
                  <div key={`mobile-stat-${i}`}>
                    <div
                      style={{
                        fontFamily: 'Georgia, serif',
                        fontSize: 22,
                        fontWeight: 400,
                        color: colors.light,
                        lineHeight: 1,
                        marginBottom: 3,
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      style={{
                        fontSize: 8,
                        fontWeight: 600,
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: 'rgba(237, 232, 223, 0.3)',
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {!isMobile && (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
              <div
                key={`card-${animationKey}`}
                style={{
                  background: 'rgba(255, 255, 255, 0.028)',
                  border: '1px solid rgba(237, 232, 223, 0.07)',
                  borderRadius: 14,
                  padding: 22,
                  animation: 'cardIn 0.6s ease 0.22s both',
                }}
              >
                <div
                  style={{
                    borderBottom: '1px solid rgba(237, 232, 223, 0.06)',
                    paddingBottom: 14,
                    marginBottom: 14,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 9,
                  }}
                >
                  {[
                    ['Location', currentProject.location],
                    ['Year', currentProject.year],
                    ['Client', currentProject.client],
                  ].map(([label, value]) => (
                    <div key={label} style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                      <span
                        style={{
                          fontSize: 8.5,
                          fontWeight: 600,
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: 'rgba(237, 232, 223, 0.26)',
                          minWidth: 52,
                          flexShrink: 0,
                        }}
                      >
                        {label}
                      </span>
                      <span style={{ fontSize: 12, color: 'rgba(237, 232, 223, 0.68)' }}>
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
                <p
                  style={{
                    fontSize: 12,
                    lineHeight: 1.8,
                    color: 'rgba(237, 232, 223, 0.42)',
                    marginBottom: 20,
                  }}
                >
                  {currentProject.description}
                </p>
                <button
                  className="explore-btn"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleExploreClick(currentProject)
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontSize: 9,
                    fontWeight: 600,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: currentProject.accent,
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    transition: 'opacity 0.25s ease',
                  }}
                >
                  <span
                    style={{
                      display: 'block',
                      width: 26,
                      height: 1,
                      background: currentProject.accent,
                      flexShrink: 0,
                    }}
                  />
                  Explore Project
                </button>
              </div>
            </div>
          )}
        </div>

        {isMobile && (
          <div
            style={{
              position: 'absolute',
              top: 20,
              right: 20,
              zIndex: 10,
              padding: '6px 14px',
              borderRadius: 20,
              background: `${currentProject.accent}22`,
              border: `1px solid ${currentProject.accent}50`,
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              pointerEvents: 'none',
              transition: 'border-color 0.35s ease, background 0.35s ease',
            }}
          >
            <span style={{
              fontSize: 7,
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: currentProject.accent,
              transition: 'color 0.35s ease',
            }}>Tap to view</span>
          </div>
        )}

        <div
          style={{
            position: 'absolute',
            bottom: 34,
            left: isMobile ? 24 : 52,
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <NavigationButton direction="prev" />
          <span
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 13,
              color: 'rgba(237, 232, 223, 0.38)',
              letterSpacing: '0.04em',
            }}
          >
            <span style={{ fontSize: 19, color: colors.light }}>{currentProject.id}</span>
            {' '}— {String(PROJECTS.length).padStart(2, '0')}
          </span>
          <NavigationButton direction="next" />
        </div>

        {!isMobile && (
          <div
            style={{
              position: 'absolute',
              bottom: 41,
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: 9,
              fontWeight: 600,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'rgba(237, 232, 223, 0.18)',
              zIndex: 10,
              whiteSpace: 'nowrap',
            }}
          >
            Click to view  ·  ← → to navigate
          </div>
        )}

        {!isMobile && (
          <div
            style={{
              position: 'absolute',
              right: 22,
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              zIndex: 10,
            }}
          >
            {PROJECTS.map((_, i) => (
              <div
                key={i}
                className={i !== currentIndex ? 'dot-nav' : ''}
                onClick={(e) => { e.stopPropagation(); navigateTo(i) }}
                style={{
                  width: 3,
                  borderRadius: 2,
                  height: i === currentIndex ? 38 : 18,
                  background: i === currentIndex ? currentProject.accent : 'rgba(237, 232, 223, 0.18)',
                  cursor: 'pointer',
                  transition: 'all 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              />
            ))}
          </div>
        )}

        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 2,
            background: 'rgba(237, 232, 223, 0.06)',
            zIndex: 10,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${((currentIndex + 1) / PROJECTS.length) * 100}%`,
              background: currentProject.accent,
              opacity: 0.75,
              transition: 'width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.4s ease',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent)',
                animation: 'progressShine 2s ease infinite',
              }}
            />
          </div>
        </div>
      </div>

      <div
        style={{
          background: '#040406',
          borderTop: '1px solid rgba(237, 232, 223, 0.05)',
          padding: isMobile ? '14px 20px' : '16px 52px',
          display: 'flex',
          gap: 10,
          overflowX: 'auto',
          scrollbarWidth: 'none',
        }}
      >
        {PROJECTS.map((project, i) => (
          <div
            key={i}
            className="thumb"
            onClick={() => navigateTo(i)}
            style={{
              flexShrink: 0,
              width: isMobile ? 90 : 118,
              height: isMobile ? 58 : 70,
              borderRadius: 9,
              overflow: 'hidden',
              cursor: 'pointer',
              position: 'relative',
              border: `1.5px solid ${i === currentIndex ? project.accent : 'transparent'}`,
              opacity: i === currentIndex ? 1 : 0.34,
              transform: i === currentIndex ? 'scale(1.05) translateY(-2px)' : 'scale(1)',
              transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <img
              src={project.image}
              alt={project.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 55%)',
              }}
            />
            <div style={{ position: 'absolute', bottom: 5, left: 7, right: 7 }}>
              <div
                style={{
                  fontSize: isMobile ? 7.5 : 8.5,
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  color: 'rgba(237, 232, 223, 0.82)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {project.name}
              </div>
            </div>
            {i === currentIndex && (
              <div
                style={{
                  position: 'absolute',
                  top: 5,
                  right: 5,
                  width: 5,
                  height: 5,
                  borderRadius: '50%',
                  background: project.accent,
                  animation: 'dotPulse 1.6s ease infinite',
                }}
              />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {modalOpen && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects