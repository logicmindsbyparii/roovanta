import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { AnimatedTextReveal, RollingText } from '../effects/Typography'

const Footer = () => {
  // Color palette matching the site
  const colors = {
    primary: '#0D2B3E',
    secondary: '#E8651A',
    muted: '#5C7A8C',
    light: '#E8EDF2',
    white: '#FFFFFF',
  }

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Expertise', href: '#expertise' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    { name: 'LinkedIn', href: '#', icon: 'in' },
    { name: 'Twitter', href: '#', icon: '𝕏' },
    { name: 'Instagram', href: '#', icon: 'ig' },
    { name: 'Facebook', href: '#', icon: 'f' },
  ]

  return (
    <footer style={{ backgroundColor: colors.white, overflow: 'hidden' }} className="pt-24 lg:pt-32">
      {/* Massive Typographic Hero Section */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 mb-20 lg:mb-32">
        <h2 
          className="font-bold tracking-tighter"
          style={{ 
            color: colors.primary, 
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: 'clamp(2.2rem, 10vw, 9rem)',
            lineHeight: 0.9
          }}
        >
          <AnimatedTextReveal text="Have an" delay={0.1} wordDelay={0.05} />
          <br/>
          <AnimatedTextReveal text="ambitious" delay={0.2} wordDelay={0.05} />
          <br/>
          <div className="flex flex-wrap items-center gap-4 md:gap-8">
            <AnimatedTextReveal text="project?" delay={0.3} wordDelay={0.05} />
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 md:mt-8"
            >
              <a 
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="group relative px-5 md:px-12 py-3 md:py-6 rounded-full text-sm md:text-xl uppercase tracking-widest font-bold overflow-hidden transition-all duration-500 inline-block"
                style={{ backgroundColor: colors.primary, color: colors.white }}
              >
                <div 
                  className="absolute inset-0 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 origin-bottom"
                  style={{ backgroundColor: colors.secondary, transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
                />
                <div className="relative z-10 mix-blend-difference text-white">
                  <RollingText text="Lets Talk" />
                </div>
              </a>
            </motion.div>
          </div>
        </h2>
      </div>

      {/* Top gradient line */}
      <div 
        style={{ 
          height: '1px',
          width: '100%',
          backgroundColor: colors.light,
        }} 
      />
      
        <div className="px-4 sm:px-6" style={{ maxWidth: '1600px', margin: '0 auto', padding: '48px 24px' }}>
        
        {/* Main Footer Content */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
          gap: '48px',
        }}>
          
          {/* Brand Column */}
          <div>
            <h3 style={{ 
              fontSize: '40px', 
              fontWeight: 'bold', 
              color: colors.primary,
              marginBottom: '16px',
            }}>
              Roovanta
              <span style={{ 
                display: 'inline-block',
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: colors.secondary,
                marginLeft: '8px',
              }} />
            </h3>
            <p style={{ fontSize: '18px', fontWeight: '400', color: colors.primary, marginBottom: '16px', letterSpacing: '-0.5px' }}>
              Rooting advance technical assistant
            </p>
            <p style={{ fontSize: '16px', color: colors.muted, maxWidth: '300px', lineHeight: '1.6' }}>
              Engineering excellence through innovation, precision, and sustainable practices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ 
              fontSize: '14px', 
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              color: colors.primary,
              marginBottom: '32px',
            }}>
              Navigate
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {quickLinks.map((link) => (
                <li key={link.name} style={{ marginBottom: '20px' }}>
                  <a 
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="inline-block text-[16px] font-medium transition-colors hover:text-[#E8651A]"
                    style={{ color: colors.muted }}
                  >
                    <RollingText text={link.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ 
              fontSize: '14px', 
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              color: colors.primary,
              marginBottom: '32px',
            }}>
              Contact
            </h4>
            <div style={{ marginBottom: '24px' }}>
              <p style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1.5px', color: colors.muted, marginBottom: '8px', fontWeight: '600' }}>
                Email
              </p>
              <a href="mailto:info@roovanta.com" className="inline-block text-[16px] font-medium transition-colors hover:text-[#E8651A]" style={{ color: colors.primary }}>
                 <RollingText text="info@roovanta.com" />
              </a>
            </div>
            <div style={{ marginBottom: '24px' }}>
              <p style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1.5px', color: colors.muted, marginBottom: '8px', fontWeight: '600' }}>
                Phone
              </p>
              <a href="tel:+919726946138" className="inline-block text-[16px] font-medium transition-colors hover:text-[#E8651A]" style={{ color: colors.primary }}>
                 <RollingText text="+91 97269 46138" />
              </a>
            </div>
            <div>
              <p style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1.5px', color: colors.muted, marginBottom: '8px', fontWeight: '600' }}>
                Office
              </p>
              <p style={{ fontSize: '16px', fontWeight: '500', color: colors.primary, marginBottom: '4px', lineHeight: '1.5' }}>
                ROOVANTA CONSULTING ENGINEERS
              </p>
              <p style={{ fontSize: '16px', color: colors.muted, lineHeight: '1.5' }}>
                803/804, Trinity Orion, Near Jolly Residency<br />
                Vesu, Surat-395007
              </p>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 style={{ 
              fontSize: '14px', 
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              color: colors.primary,
              marginBottom: '32px',
            }}>
              Connect
            </h4>
            <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
              {socialLinks.map((social) => (
                <a 
                  key={social.name}
                  href={social.href}
                  style={{ 
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: `1px solid ${colors.light}`,
                    color: colors.primary,
                    textDecoration: 'none',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = colors.secondary
                    e.currentTarget.style.color = colors.white
                    e.currentTarget.style.borderColor = colors.secondary
                    e.currentTarget.style.transform = 'translateY(-4px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent'
                    e.currentTarget.style.color = colors.primary
                    e.currentTarget.style.borderColor = colors.light
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            
            {/* Newsletter */}
            <div>
              <p style={{ 
                fontSize: '13px',
                textTransform: 'uppercase',
                letterSpacing: '1.5px',
                color: colors.muted,
                marginBottom: '16px',
                fontWeight: '600',
              }}>
                Newsletter
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="email"
                  placeholder="Your email"
                  className="flex-1 min-w-0"
                  style={{ 
                    padding: '14px 20px',
                    fontSize: '16px',
                    borderRadius: '9999px',
                    border: `1px solid ${colors.light}`,
                    backgroundColor: `${colors.light}40`,
                    color: colors.primary,
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    width: '100%',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = colors.secondary
                    e.currentTarget.style.boxShadow = `0 0 0 2px ${colors.secondary}20`
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = colors.light
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                />
                <button 
                  style={{ 
                    padding: '14px 28px',
                    fontSize: '16px',
                    fontWeight: '600',
                    borderRadius: '9999px',
                    border: 'none',
                    backgroundColor: colors.primary,
                    color: colors.white,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = colors.secondary
                    e.currentTarget.style.transform = 'scale(1.05)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = colors.primary
                    e.currentTarget.style.transform = 'scale(1)'
                  }}
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ 
          height: '1px',
          width: '100%',
          backgroundColor: colors.light,
          margin: '64px 0 40px',
        }} />

        {/* Bottom Bar */}
        <div style={{ 
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
        }}>
          <p style={{ fontSize: '15px', color: colors.muted, fontWeight: '400' }}>
            © 2026 Roovanta Consulting Engineers. All rights reserved.
          </p>
          
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a 
                key={item}
                href="#"
                className="inline-block text-[13px] font-medium transition-colors hover:text-[#E8651A]"
                style={{ color: colors.muted }}
              >
                <RollingText text={item} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer