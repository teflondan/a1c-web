"use client";
import React, { useState, useEffect, useRef } from 'react';

// Hook - triggers when centered, resets when out of view
function useInViewCenter(threshold = 0.4) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold, rootMargin: '-5% 0px -5% 0px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  
  return [ref, isInView];
}

// Animated counter - triggers on page load OR when scrolled into view
function AnimatedCounter({ value, suffix = '', prefix = '', isInView, duration = 2500 }) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const animationRef = useRef(null);
  const startTimeRef = useRef(null);
  
  useEffect(() => {
    // Start animation if in view OR after initial page load delay
    const shouldAnimate = isInView || hasAnimated;
    
    if (!shouldAnimate && !hasAnimated) {
      // Auto-start after 500ms if not already animated (for mobile/app links)
      const autoStart = setTimeout(() => {
        setHasAnimated(true);
      }, 500);
      return () => clearTimeout(autoStart);
    }
    
    if (!shouldAnimate) return;
    
    if (!hasAnimated) setHasAnimated(true);
    
    startTimeRef.current = performance.now();
    
    const animate = (currentTime) => {
      if (!startTimeRef.current) startTimeRef.current = currentTime;
      const elapsed = currentTime - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(Math.round(value * eased));
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isInView, hasAnimated, value, duration]);
  
  return <span>{prefix}{displayValue}{suffix}</span>;
}

export default function A1CHomepage() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div style={{
      background: '#0a0a0f',
      minHeight: '100vh',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-40px, 30px) scale(0.95); }
          66% { transform: translate(20px, -40px) scale(1.05); }
        }
        .nav-dropdown { position: relative; }
        .nav-dropdown:hover .dropdown-menu { opacity: 1; visibility: visible; transform: translateY(0); }
        .dropdown-menu {
          position: absolute;
          top: 100%;
          left: -20px;
          padding-top: 12px;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px);
          transition: all 0.3s ease;
        }
        .dropdown-content {
          background: rgba(20, 20, 30, 0.98);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 8px;
          min-width: 220px;
          backdrop-filter: blur(20px);
        }
        .dropdown-item {
          display: block;
          padding: 12px 16px;
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          border-radius: 8px;
          transition: all 0.2s ease;
        }
        .dropdown-item:hover {
          background: rgba(59, 130, 246, 0.1);
          color: #ffffff;
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .hero-stats { grid-template-columns: repeat(2, 1fr) !important; gap: 12px !important; }
          .investments-grid { grid-template-columns: 1fr !important; }
          .investments-header { flex-direction: column !important; align-items: flex-start !important; gap: 16px !important; }
          .investments-header-desc { text-align: left !important; max-width: 100% !important; }
          .why-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .why-items { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
          .footer-bottom { flex-direction: column !important; gap: 12px !important; text-align: center !important; }
          .hero-section { padding: 0 20px !important; }
          .section-padding { padding-left: 20px !important; padding-right: 20px !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
          .mobile-menu-overlay { display: none !important; }
        }
      `}</style>
      
      <Navigation scrollY={scrollY} />
      <HeroSection loaded={loaded} mousePos={mousePos} />
      <InvestmentsSection />
      <WhyA1CSection />
      <CTASection />
      <Footer />
    </div>
  );
}

// ============ NAVIGATION ============
function Navigation({ scrollY }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const investmentLinks = [
    { label: 'Global Public Equities', href: '/global-equities' },
    { label: 'Private Equity', href: '/private-equity' },
    { label: 'Alternative Assets', href: '/alternative-assets' },
    { label: 'Property Development', href: '/property-development' },
  ];

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: scrollY > 50 ? '12px 24px' : '16px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: scrollY > 50 ? 'rgba(10, 10, 15, 0.95)' : 'transparent',
        backdropFilter: scrollY > 50 ? 'blur(20px)' : 'none',
        borderBottom: scrollY > 50 ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
        transition: 'all 0.4s ease',
      }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            background: '#f0f0f0',
            borderRadius: '8px',
            padding: '8px 12px',
          }}>
            <span style={{
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 700,
              fontSize: '18px',
              color: '#0a0a0f',
            }}>A1C</span>
          </div>
          <span className="desktop-nav" style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 500,
            fontSize: '18px',
            color: '#ffffff',
          }}>Capital Management</span>
        </a>
        
        {/* Desktop Navigation */}
        <div className="desktop-nav" style={{ display: 'flex', gap: '36px', alignItems: 'center' }}>
          <div className="nav-dropdown">
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.7)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              Investments
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" style={{ opacity: 0.5 }}>
                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
              </svg>
            </span>
            <div className="dropdown-menu">
              <div className="dropdown-content">
                {investmentLinks.map((link) => (
                  <a key={link.href} href={link.href} className="dropdown-item">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <a href="/team" style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 500,
            color: 'rgba(255, 255, 255, 0.7)',
            textDecoration: 'none',
          }}>Our Team</a>
          <a href="/contact" style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 500,
            color: 'rgba(255, 255, 255, 0.7)',
            textDecoration: 'none',
          }}>Contact</a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: '#fff',
            fontSize: '24px',
            cursor: 'pointer',
            padding: '8px',
          }}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="mobile-menu-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(10, 10, 15, 0.98)',
            zIndex: 999,
            paddingTop: '80px',
            padding: '100px 24px 40px',
            overflowY: 'auto',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ marginBottom: '16px' }}>
              <span style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.4)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}>Investments</span>
            </div>
            {investmentLinks.map((link) => (
              <a 
                key={link.href} 
                href={link.href}
                style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: '20px',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.8)',
                  textDecoration: 'none',
                  padding: '12px 0',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                }}
              >
                {link.label}
              </a>
            ))}
            <div style={{ marginTop: '24px', marginBottom: '16px' }}>
              <span style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.4)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}>Company</span>
            </div>
            <a 
              href="/team"
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '20px',
                fontWeight: 400,
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              }}
            >
              Our Team
            </a>
            <a 
              href="/contact"
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '20px',
                fontWeight: 400,
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              }}
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </>
  );
}

// ============ HERO SECTION ============
function HeroSection({ loaded, mousePos }) {
  const [statsRef, statsInView] = useInViewCenter(0.5);
  
  const stats = [
    { value: 12, prefix: '$', suffix: 'M+', label: 'Assets Managed' },
    { value: 10, suffix: '+', label: 'Years Experience' },
    { value: 531, suffix: '%', label: 'Cumulative Return (2020–2024)' },
    { value: 4, suffix: '', label: 'Verticals Generating 20%+ Returns p.a.' },
  ];

  return (
    <section className="hero-section" style={{
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
    }}>
      {/* Background elements */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          top: '5%',
          left: '60%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 60%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`,
          transition: 'transform 0.3s ease-out',
          animation: 'float1 20s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          left: '10%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, transparent 60%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          animation: 'float2 25s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
      </div>
      
      {/* Content */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        paddingTop: '100px',
        position: 'relative',
        zIndex: 1,
        width: '100%',
      }}>
        <div style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}>
          <div style={{
            display: 'inline-block',
            padding: '8px 16px',
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            borderRadius: '20px',
            marginBottom: '24px',
          }}>
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              fontWeight: 500,
              color: '#3b82f6',
            }}>Multi-Strategy Investment Fund</span>
          </div>
        </div>
        
        <h1 style={{
          fontFamily: 'Outfit, sans-serif',
          fontSize: 'clamp(48px, 7vw, 82px)',
          fontWeight: 300,
          lineHeight: 1.08,
          color: '#ffffff',
          marginBottom: '28px',
          maxWidth: '850px',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
        }}>
          Passion for{' '}
          <span style={{
            background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 50%, #8b5cf6 100%)',
            backgroundSize: '200% 200%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: 500,
          }}>uncovering</span>
          <br />new opportunities
        </h1>
        
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '18px',
          lineHeight: 1.7,
          color: 'rgba(255, 255, 255, 0.6)',
          maxWidth: '540px',
          marginBottom: '100px',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
        }}>
          Strategic investments across Global Public Equities, Private Equity, and Alternative Assets.
        </p>
        
        {/* Stats Grid */}
        <div
          ref={statsRef}
          className="hero-stats"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px',
            marginTop: '40px',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              style={{
                padding: '20px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '14px',
              }}
            >
              <div style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '32px',
                fontWeight: 600,
                background: 'linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.8) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '4px',
              }}>
                <AnimatedCounter 
                  value={stat.value} 
                  suffix={stat.suffix} 
                  prefix={stat.prefix}
                  isInView={statsInView}
                />
              </div>
              <div style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                color: 'rgba(255, 255, 255, 0.5)',
              }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ INVESTMENTS SECTION ============
function InvestmentsSection() {
  const [ref, isInView] = useInViewCenter(0.2);
  
  const verticals = [
    {
      number: '01',
      title: 'Global Public Equities',
      description: 'Identifying opportunities across public markets worldwide.',
      stat: '531%',
      statLabel: 'Cumulative Return (2020–2024)',
      gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
      companies: ['USTech100', 'Tesla', 'TAVHL', 'US500'],
      href: '/global-equities',
    },
    {
      number: '02',
      title: 'Private Equity',
      description: 'Access to companies shaping the future of technology.',
      stat: '2.2x',
      statLabel: 'Avg. Multiple',
      gradient: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
      companies: ['SpaceX', 'OpenAI', 'ByteDance', 'Discord'],
      href: '/private-equity',
    },
    {
      number: '03',
      title: 'Alternative Assets',
      description: 'Diversified exposure to uncorrelated high-potential returns.',
      stat: '35%',
      statLabel: 'Avg. Return',
      gradient: 'linear-gradient(135deg, #06b6d4, #0891b2)',
      companies: ['Crypto', 'Number Plates', 'Classic Cars'],
      href: '/alternative-assets',
    },
    {
      number: '04',
      title: 'Property Development',
      description: 'Strategic real estate in high-growth markets.',
      stat: '30%',
      statLabel: 'Avg. IRR',
      gradient: 'linear-gradient(135deg, #10b981, #059669)',
      companies: ['Sydney', 'Melbourne', 'Dubai'],
      href: '/property-development',
    },
  ];

  return (
    <section id="investments" ref={ref} className="section-padding" style={{ padding: '60px 24px 80px', position: 'relative' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Section header */}
        <div className="investments-header" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '32px',
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}>
          <div>
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              color: '#3b82f6',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}>Investment Strategies</span>
            <h2 style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: '38px',
              fontWeight: 400,
              color: '#ffffff',
              marginTop: '10px',
              lineHeight: 1.1,
            }}>
              Four verticals<br />
              <span style={{ color: 'rgba(255, 255, 255, 0.4)' }}>One vision</span>
            </h2>
          </div>
          <p className="investments-header-desc" style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            lineHeight: 1.7,
            color: 'rgba(255, 255, 255, 0.5)',
            maxWidth: '300px',
            textAlign: 'right',
          }}>
            Each vertical operates independently with specialized expertise, unified by our 
            commitment to exceptional risk-adjusted returns.
          </p>
        </div>
        
        {/* Cards grid */}
        <div className="investments-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '16px',
        }}>
          {verticals.map((vertical, i) => (
            <VerticalCard 
              key={vertical.number} 
              vertical={vertical} 
              index={i}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function VerticalCard({ vertical, index, isInView }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <a
      href={vertical.href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'block',
        position: 'relative',
        padding: '32px',
        background: isHovered ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)',
        border: isHovered ? '1px solid rgba(255,255,255,0.15)' : '1px solid rgba(255,255,255,0.06)',
        borderRadius: '20px',
        cursor: 'pointer',
        overflow: 'hidden',
        textDecoration: 'none',
        opacity: isInView ? 1 : 0,
        transform: isInView 
          ? (isHovered ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)')
          : 'translateY(40px) scale(0.98)',
        transition: `all 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + index * 0.06}s`,
        boxShadow: isHovered ? '0 20px 40px -15px rgba(0,0,0,0.4)' : 'none',
      }}
    >
      {/* Hover glow */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '150px',
        background: vertical.gradient,
        opacity: isHovered ? 0.15 : 0,
        filter: 'blur(50px)',
        transition: 'opacity 0.5s ease',
      }} />
      
      {/* Number */}
      <div style={{
        position: 'absolute',
        top: '24px',
        right: '24px',
        fontFamily: 'Outfit, sans-serif',
        fontSize: '13px',
        fontWeight: 500,
        color: 'rgba(255, 255, 255, 0.25)',
      }}>{vertical.number}</div>
      
      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h3 style={{
          fontFamily: 'Outfit, sans-serif',
          fontSize: '24px',
          fontWeight: 500,
          color: '#ffffff',
          marginBottom: '8px',
        }}>{vertical.title}</h3>
        
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '14px',
          lineHeight: 1.6,
          color: 'rgba(255, 255, 255, 0.55)',
          marginBottom: '20px',
        }}>{vertical.description}</p>
        
        {/* Companies */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginBottom: '20px',
        }}>
          {vertical.companies.map((company, j) => (
            <span key={j} style={{
              padding: '5px 10px',
              background: 'rgba(255, 255, 255, 0.06)',
              borderRadius: '6px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.65)',
            }}>{company}</span>
          ))}
        </div>
        
        {/* Stat + Explore Button */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          paddingTop: '16px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        }}>
          <div>
            <div style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: '32px',
              fontWeight: 600,
              background: vertical.gradient,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              lineHeight: 1,
            }}>{vertical.stat}</div>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              color: 'rgba(255, 255, 255, 0.45)',
              marginTop: '4px',
            }}>{vertical.statLabel}</div>
          </div>
          
          {/* Explore Button - More prominent */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 14px',
            background: isHovered ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)',
            borderRadius: '8px',
            opacity: 1,
            transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
            transition: 'all 0.3s ease',
          }}>
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '12px',
              fontWeight: 500,
              color: '#ffffff',
            }}>Explore</span>
            <span style={{ color: '#ffffff', fontSize: '12px' }}>→</span>
          </div>
        </div>
      </div>
    </a>
  );
}

// ============ WHY A1C ============
function WhyA1CSection() {
  const [ref, isInView] = useInViewCenter(0.3);
  
  const items = [
    { 
      title: 'Access', 
      description: 'Direct access to premier investment opportunities through our extensive network of founders, VCs, and industry leaders.',
      icon: '◆'
    },
    { 
      title: 'Global Reach', 
      description: 'Strategic presence across key markets, capturing opportunities worldwide.',
      icon: '◆'
    },
    { 
      title: 'Alignment', 
      description: 'Institutional-grade due diligence applied to every opportunity. We invest our own capital alongside yours.',
      icon: '◆'
    },
  ];

  return (
    <section ref={ref} style={{ padding: '60px 32px', position: 'relative' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="why-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '48px',
          alignItems: 'center',
        }}>
          {/* Left side */}
          <div style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateX(0)' : 'translateX(-30px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}>
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              color: '#3b82f6',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}>Our Edge</span>
            <h2 style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: '38px',
              fontWeight: 400,
              color: '#ffffff',
              marginTop: '10px',
              lineHeight: 1.2,
            }}>
              Why A1C
            </h2>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '15px',
              lineHeight: 1.7,
              color: 'rgba(255, 255, 255, 0.5)',
              marginTop: '14px',
              maxWidth: '380px',
            }}>
              We bring institutional rigor to alternative investments, 
              with the agility to capture opportunities others miss.
            </p>
          </div>
          
          {/* Right side - items */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}>
            {items.map((item, i) => (
              <div
                key={item.title}
                style={{
                  padding: '20px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '14px',
                  opacity: isInView ? 1 : 0,
                  transform: isInView ? 'translateX(0)' : 'translateX(30px)',
                  transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + i * 0.1}s`,
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '6px',
                }}>
                  <span style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    color: '#3b82f6',
                  }}>{item.icon}</span>
                  <h3 style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: '17px',
                    fontWeight: 500,
                    color: '#ffffff',
                  }}>{item.title}</h3>
                </div>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px',
                  lineHeight: 1.5,
                  color: 'rgba(255, 255, 255, 0.5)',
                  paddingLeft: '24px',
                }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ CTA SECTION ============
function CTASection() {
  const [ref, isInView] = useInViewCenter(0.4);

  return (
    <section ref={ref} style={{
      padding: '60px 32px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(6, 182, 212, 0.04) 100%)',
      }} />
      
      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        position: 'relative',
        textAlign: 'center',
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'scale(1)' : 'scale(0.95)',
        transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
      }}>
        <h2 style={{
          fontFamily: 'Outfit, sans-serif',
          fontSize: '32px',
          fontWeight: 400,
          color: '#ffffff',
          marginBottom: '12px',
          lineHeight: 1.2,
        }}>Ready to explore<br />exceptional opportunities?</h2>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '15px',
          lineHeight: 1.7,
          color: 'rgba(255, 255, 255, 0.5)',
          marginBottom: '24px',
        }}>Let's discuss how A1C can help you access unique investment opportunities.</p>
        <a href="/contact" style={{
          display: 'inline-block',
          padding: '14px 32px',
          borderRadius: '10px',
          border: 'none',
          background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
          fontFamily: 'Inter, sans-serif',
          fontSize: '14px',
          fontWeight: 600,
          color: '#ffffff',
          textDecoration: 'none',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
        }}>Start a Conversation</a>
      </div>
    </section>
  );
}

// ============ FOOTER ============
function Footer() {
  const investmentLinks = [
    { label: 'Global Public Equities', href: '/global-equities' },
    { label: 'Private Equity', href: '/private-equity' },
    { label: 'Alternative Assets', href: '/alternative-assets' },
    { label: 'Property Development', href: '/property-development' },
  ];

  const companyLinks = [
    { label: 'Our Team', href: '/team' },
    { label: 'Contact', href: '/contact' },
  ];

  const legalLinks = [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Disclosures', href: '/disclosures' },
    { label: 'Terms of Use', href: '/terms' },
  ];

  return (
    <footer style={{
      padding: '48px 32px 32px',
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        {/* Main footer content */}
        <div className="footer-grid" style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: '40px',
          marginBottom: '40px',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div style={{
                background: '#f0f0f0',
                borderRadius: '8px',
                padding: '6px 10px',
              }}>
                <span style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: 700,
                  fontSize: '14px',
                  color: '#0a0a0f',
                }}>A1C</span>
              </div>
              <span style={{
                fontFamily: 'Outfit, sans-serif',
                fontWeight: 500,
                fontSize: '14px',
                color: '#ffffff',
              }}>Capital Management</span>
            </div>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '12px',
              lineHeight: 1.6,
              color: 'rgba(255, 255, 255, 0.4)',
              maxWidth: '260px',
            }}>
              Multi-strategy investment fund delivering differentiated returns across public and private markets.
            </p>
            {/* Social links */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
              <a href="https://www.linkedin.com/company/a1c/" target="_blank" rel="noopener noreferrer" style={{
                width: '32px',
                height: '32px',
                borderRadius: '6px',
                background: 'rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'rgba(255, 255, 255, 0.5)',
                textDecoration: 'none',
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="https://x.com/a1ccap" target="_blank" rel="noopener noreferrer" style={{
                width: '32px',
                height: '32px',
                borderRadius: '6px',
                background: 'rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'rgba(255, 255, 255, 0.5)',
                textDecoration: 'none',
              }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/danynaqvi/" target="_blank" rel="noopener noreferrer" style={{
                width: '32px',
                height: '32px',
                borderRadius: '6px',
                background: 'rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'rgba(255, 255, 255, 0.5)',
                textDecoration: 'none',
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Investments */}
          <div>
            <h4 style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.4)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '14px',
            }}>Investments</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {investmentLinks.map((link) => (
                <a key={link.href} href={link.href} style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px',
                  color: 'rgba(255, 255, 255, 0.6)',
                  textDecoration: 'none',
                }}>{link.label}</a>
              ))}
            </div>
          </div>
          
          {/* Company */}
          <div>
            <h4 style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.4)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '14px',
            }}>Company</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {companyLinks.map((link) => (
                <a key={link.href} href={link.href} style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px',
                  color: 'rgba(255, 255, 255, 0.6)',
                  textDecoration: 'none',
                }}>{link.label}</a>
              ))}
            </div>
          </div>
          
          {/* Legal */}
          <div>
            <h4 style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.4)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '14px',
            }}>Legal</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {legalLinks.map((link) => (
                <a key={link.href} href={link.href} style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px',
                  color: 'rgba(255, 255, 255, 0.6)',
                  textDecoration: 'none',
                }}>{link.label}</a>
              ))}
            </div>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="footer-bottom" style={{
          paddingTop: '20px',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <span style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            color: 'rgba(255, 255, 255, 0.3)',
          }}>© 2025 A1C Capital Management. All rights reserved.</span>
          <span style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            color: 'rgba(255, 255, 255, 0.3)',
          }}>Singapore • Dubai</span>
        </div>
      </div>
    </footer>
  );
}
