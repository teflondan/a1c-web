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

export default function GlobalEquitiesPage() {
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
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
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes barGrow {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }
        .nav-dropdown { position: relative; }
        .nav-dropdown:hover .dropdown-menu { opacity: 1; visibility: visible; transform: translateY(0); }
        .dropdown-menu { position: absolute; top: 100%; left: -20px; padding-top: 12px; opacity: 0; visibility: hidden; transform: translateY(-10px); transition: all 0.3s ease; }
        .dropdown-content { background: rgba(20, 20, 30, 0.98); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 8px; min-width: 220px; backdrop-filter: blur(20px); }
        .dropdown-item { display: block; padding: 12px 16px; color: rgba(255, 255, 255, 0.7); text-decoration: none; font-family: 'Inter', sans-serif; font-size: 14px; border-radius: 8px; transition: all 0.2s ease; }
        .dropdown-item:hover { background: rgba(59, 130, 246, 0.1); color: #ffffff; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .approach-grid { grid-template-columns: 1fr !important; }
          .holdings-grid { 
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 12px !important;
          }
          .holdings-grid > div { 
            padding: 24px 16px !important;
          }
          .performance-grid { grid-template-columns: 1fr !important; }
          .performance-chart { 
            padding: 20px 16px !important;
          }
          .chart-area {
            height: 220px !important;
            padding-bottom: 30px !important;
          }
          .chart-bar {
            width: 36px !important;
          }
          .chart-return-label {
            font-size: 12px !important;
          }
          .chart-year-label {
            font-size: 11px !important;
          }
          .hero-content { padding: 120px 20px 60px !important; }
          .section-padding { padding: 60px 20px !important; }
          .strategy-header { flex-direction: column !important; align-items: flex-start !important; gap: 16px !important; }
          .strategy-desc { text-align: left !important; max-width: 100% !important; }
          .site-footer { padding: 32px 20px !important; }
          .footer-content { 
            flex-direction: column !important; 
            gap: 24px !important; 
            align-items: center !important;
            text-align: center !important;
          }
          .footer-left {
            flex-direction: column !important;
            gap: 12px !important;
          }
          .footer-links { gap: 24px !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
          .mobile-menu-overlay { display: none !important; }
        }
      `}</style>
      
      {/* Navigation */}
      <Navigation scrollY={scrollY} />
      
      {/* Hero */}
      <HeroSection loaded={loaded} />
      
      {/* Our Approach */}
      <ApproachSection />
      
      {/* Select Holdings */}
      <HoldingsSection />
      
      {/* Performance */}
      <PerformanceSection />
      
      {/* CTA */}
      <CTASection />
      
      {/* Footer */}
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
        
        <div className="desktop-nav" style={{ display: 'flex', gap: '36px', alignItems: 'center' }}>
          <div className="nav-dropdown">
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              fontWeight: 500,
              color: '#ffffff',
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
          <a href="/team" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}>Our Team</a>
          <a href="/contact" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}>Contact</a>
          <a href="/" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none', padding: '6px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px' }}>Home</a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ display: 'none', background: 'none', border: 'none', color: '#fff', fontSize: '24px', cursor: 'pointer', padding: '8px' }}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(10, 10, 15, 0.98)', zIndex: 999, padding: '100px 24px 40px', overflowY: 'auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ marginBottom: '16px' }}>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Investments</span>
            </div>
            {investmentLinks.map((link) => (
              <a key={link.href} href={link.href} style={{ fontFamily: 'Outfit, sans-serif', fontSize: '20px', fontWeight: 400, color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', padding: '12px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>{link.label}</a>
            ))}
            <div style={{ marginTop: '24px', marginBottom: '16px' }}>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Company</span>
            </div>
            <a href="/team" style={{ fontFamily: 'Outfit, sans-serif', fontSize: '20px', fontWeight: 400, color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', padding: '12px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>Our Team</a>
            <a href="/contact" style={{ fontFamily: 'Outfit, sans-serif', fontSize: '20px', fontWeight: 400, color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', padding: '12px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>Contact</a>
            <a href="/" style={{ fontFamily: 'Outfit, sans-serif', fontSize: '20px', fontWeight: 400, color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', padding: '12px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>Home</a>
          </div>
        </div>
      )}
    </>
  );
}

// ============ HERO SECTION ============
function HeroSection({ loaded }) {
  return (
    <section style={{
      minHeight: '80vh',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
    }}>
      {/* Background */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          top: '10%',
          right: '15%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 60%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          animation: 'float1 25s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '20%',
          left: '10%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(29, 78, 216, 0.12) 0%, transparent 60%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
        }} />
        
        {/* Grid overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }} />
      </div>
      
      {/* Content */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '140px 48px 80px',
        position: 'relative',
        zIndex: 1,
        width: '100%',
      }}>
        {/* Headline */}
        <h1 style={{
          fontFamily: 'Outfit, sans-serif',
          fontSize: 'clamp(42px, 6vw, 72px)',
          fontWeight: 400,
          lineHeight: 1.1,
          color: '#ffffff',
          marginBottom: '24px',
          maxWidth: '800px',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
        }}>
          Global Public{' '}
          <span style={{
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: 500,
          }}>Equities</span>
        </h1>
        
        {/* Subheadline */}
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '19px',
          lineHeight: 1.7,
          color: 'rgba(255, 255, 255, 0.55)',
          maxWidth: '600px',
          marginBottom: '48px',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
        }}>
          Identifying opportunities across public markets worldwide through proprietary algorithmic systems and disciplined value investing.
        </p>
        
        {/* Hero stat */}
        <div style={{
          display: 'inline-block',
          padding: '32px 48px',
          background: 'rgba(59, 130, 246, 0.08)',
          border: '1px solid rgba(59, 130, 246, 0.2)',
          borderRadius: '20px',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
        }}>
          <div style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '56px',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '4px',
          }}>531%</div>
          <div style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 500,
            color: 'rgba(255, 255, 255, 0.5)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}>Cumulative Return (2020–2024)</div>
        </div>
      </div>
    </section>
  );
}

// ============ APPROACH SECTION ============
function ApproachSection() {
  const [ref, isInView] = useInViewCenter(0.3);
  
  const approaches = [
    {
      number: '01',
      title: 'Algorithmic Alpha Engine',
      description: 'Our proprietary machine learning system continuously analyses global macro signals, market microstructure, and cross-asset correlations to identify asymmetric opportunities in real-time.',
      points: ['Proprietary ML architecture', 'Multi-factor signal processing', 'Systematic alpha generation'],
    },
    {
      number: '02',
      title: 'Value Investing',
      description: 'We identify well-run companies with strong competitive moats trading below intrinsic value. Our long-term investment horizon allows us to capture value as the market recognises quality.',
      points: ['Strong competitive moats', 'Undervalued opportunities', 'Long-term holding period'],
    },
  ];

  return (
    <section ref={ref} style={{
      padding: '80px 32px',
      position: 'relative',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          marginBottom: '60px',
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}>
          <span style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px',
            fontWeight: 600,
            color: '#3b82f6',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}>Our Approach</span>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '42px',
            fontWeight: 400,
            color: '#ffffff',
            marginTop: '16px',
          }}>Dual Strategy Approach</h2>
        </div>
        
        {/* Cards */}
        <div className="approach-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '32px',
        }}>
          {approaches.map((approach, i) => (
            <div
              key={i}
              style={{
                padding: '48px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '24px',
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(40px)',
                transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + i * 0.15}s`,
              }}
            >
              <span style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '48px',
                fontWeight: 300,
                color: 'rgba(59, 130, 246, 0.3)',
              }}>{approach.number}</span>
              
              <h3 style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '28px',
                fontWeight: 500,
                color: '#ffffff',
                marginTop: '16px',
                marginBottom: '16px',
              }}>{approach.title}</h3>
              
              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '15px',
                lineHeight: 1.7,
                color: 'rgba(255, 255, 255, 0.55)',
                marginBottom: '24px',
              }}>{approach.description}</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {approach.points.map((point, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: '#3b82f6',
                    }} />
                    <span style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '14px',
                      color: 'rgba(255, 255, 255, 0.7)',
                    }}>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ HOLDINGS SECTION ============
function HoldingsSection() {
  const [ref, isInView] = useInViewCenter(0.3);
  
  const holdings = [
    { ticker: 'TAVHL', exchange: 'IST', name: 'TAV Airports' },
    { ticker: 'TSLA', exchange: 'NASDAQ', name: 'Tesla Inc' },
    { ticker: '1810', exchange: 'HKG', name: 'Xiaomi Corp' },
    { ticker: 'NDX', exchange: 'NASDAQ-100', name: 'Index' },
  ];

  return (
    <section ref={ref} style={{
      padding: '80px 32px',
      position: 'relative',
      background: 'rgba(255, 255, 255, 0.01)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          marginBottom: '60px',
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}>
          <span style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px',
            fontWeight: 600,
            color: '#3b82f6',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}>Portfolio</span>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '42px',
            fontWeight: 400,
            color: '#ffffff',
            marginTop: '16px',
          }}>Select Holdings</h2>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '16px',
            color: 'rgba(255, 255, 255, 0.5)',
            marginTop: '12px',
          }}>A curated selection of current positions</p>
        </div>
        
        {/* Holdings grid */}
        <div className="holdings-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '20px',
        }}>
          {holdings.map((holding, i) => (
            <div
              key={i}
              style={{
                padding: '32px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '16px',
                textAlign: 'center',
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + i * 0.1}s`,
              }}
            >
              <div style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '28px',
                fontWeight: 600,
                color: '#ffffff',
                marginBottom: '8px',
              }}>{holding.ticker}</div>
              
              <div style={{
                display: 'inline-block',
                padding: '4px 12px',
                background: 'rgba(59, 130, 246, 0.1)',
                borderRadius: '6px',
                marginBottom: '12px',
              }}>
                <span style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: '#3b82f6',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>{holding.exchange}</span>
              </div>
              
              <div style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                color: 'rgba(255, 255, 255, 0.4)',
              }}>{holding.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ PERFORMANCE SECTION ============
function PerformanceSection() {
  const [ref, isInView] = useInViewCenter(0.3);
  
  const years = [
    { year: '2020', return: 95.86, positive: true },
    { year: '2021', return: 182.24, positive: true },
    { year: '2022', return: -10.5, positive: false },
    { year: '2023', return: 27.57, positive: true },
    { year: '2024', return: 35.07, positive: true },
  ];
  
  const maxReturn = 182.24;

  return (
    <section ref={ref} style={{
      padding: '80px 32px',
      position: 'relative',
    }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '800px',
        height: '800px',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, transparent 60%)',
        filter: 'blur(80px)',
      }} />
      
      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '60px',
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}>
          <span style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px',
            fontWeight: 600,
            color: '#3b82f6',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}>Track Record</span>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '42px',
            fontWeight: 400,
            color: '#ffffff',
            marginTop: '16px',
          }}>Performance</h2>
        </div>
        
        {/* Bar chart */}
        <div className="performance-chart" style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          borderRadius: '24px',
          padding: '48px',
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
        }}>
          {/* Chart area */}
          <div className="chart-area" style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-around',
            height: '300px',
            paddingBottom: '40px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            position: 'relative',
          }}>
            {years.map((data, i) => {
              const barHeight = Math.abs(data.return) / maxReturn * 220;
              
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '12px',
                    flex: 1,
                  }}
                >
                  {/* Return label */}
                  <div className="chart-return-label" style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: '18px',
                    fontWeight: 600,
                    color: data.positive ? '#10b981' : '#ef4444',
                    opacity: isInView ? 1 : 0,
                    transition: `opacity 0.5s ease ${0.5 + i * 0.1}s`,
                  }}>
                    {data.positive ? '+' : ''}{data.return}%
                  </div>
                  
                  {/* Bar */}
                  <div className="chart-bar" style={{
                    width: '60px',
                    height: `${barHeight}px`,
                    background: data.positive 
                      ? 'linear-gradient(180deg, #10b981 0%, #059669 100%)'
                      : 'linear-gradient(180deg, #ef4444 0%, #dc2626 100%)',
                    borderRadius: data.positive ? '8px 8px 0 0' : '0 0 8px 8px',
                    transform: isInView ? 'scaleY(1)' : 'scaleY(0)',
                    transformOrigin: data.positive ? 'bottom' : 'top',
                    transition: `transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.3 + i * 0.1}s`,
                  }} />
                  
                  {/* Year label */}
                  <div className="chart-year-label" style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    fontWeight: 500,
                    color: 'rgba(255, 255, 255, 0.5)',
                    position: 'absolute',
                    bottom: '12px',
                  }}>{data.year}</div>
                </div>
              );
            })}
          </div>
          
          {/* Summary */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '60px',
            marginTop: '32px',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '36px',
                fontWeight: 600,
                background: 'linear-gradient(135deg, #10b981, #059669)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>531%</div>
              <div style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                color: 'rgba(255, 255, 255, 0.5)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>Cumulative Return</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '36px',
                fontWeight: 600,
                color: '#ffffff',
              }}>2020–2024</div>
              <div style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                color: 'rgba(255, 255, 255, 0.5)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>Track Record</div>
            </div>
          </div>
        </div>
        
        {/* Disclaimer */}
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '12px',
          color: 'rgba(255, 255, 255, 0.3)',
          textAlign: 'center',
          marginTop: '24px',
        }}>
          Past performance is not indicative of future results. All figures independently verified.
        </p>
      </div>
    </section>
  );
}

// ============ CTA SECTION ============
function CTASection() {
  const [ref, isInView] = useInViewCenter(0.4);

  return (
    <section ref={ref} style={{
      padding: '80px 32px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(29, 78, 216, 0.04) 100%)',
      }} />
      
      <div style={{
        maxWidth: '700px',
        margin: '0 auto',
        position: 'relative',
        textAlign: 'center',
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'scale(1)' : 'scale(0.95)',
        transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
      }}>
        <h2 style={{
          fontFamily: 'Outfit, sans-serif',
          fontSize: '42px',
          fontWeight: 400,
          color: '#ffffff',
          marginBottom: '20px',
          lineHeight: 1.2,
        }}>Interested in learning more?</h2>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '17px',
          lineHeight: 1.7,
          color: 'rgba(255, 255, 255, 0.5)',
          marginBottom: '36px',
        }}>Let's discuss how our Global Public Equities strategy can work for your portfolio.</p>
        <a href="/contact" style={{
          display: 'inline-block',
          padding: '16px 36px',
          borderRadius: '10px',
          border: 'none',
          background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
          fontFamily: 'Inter, sans-serif',
          fontSize: '15px',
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
  return (
    <footer className="site-footer" style={{
      padding: '40px 32px',
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    }}>
      <div className="footer-content" style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div className="footer-left" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            background: '#f0f0f0',
            borderRadius: '8px',
            padding: '8px 12px',
          }}>
            <span style={{
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 700,
              fontSize: '14px',
              color: '#0a0a0f',
            }}>A1C</span>
          </div>
          <span className="footer-copyright" style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px',
            color: 'rgba(255, 255, 255, 0.4)',
          }}>© 2025 A1C Capital Management</span>
        </div>
        
        <div className="footer-links" style={{ display: 'flex', gap: '32px' }}>
          {['Privacy', 'Disclosures', 'Terms'].map((link) => (
            <a key={link} href={`/${link.toLowerCase()}`} style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              color: 'rgba(255, 255, 255, 0.4)',
              textDecoration: 'none',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => e.target.style.color = '#ffffff'}
            onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.4)'}
            >{link}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
