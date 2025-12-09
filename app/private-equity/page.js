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

export default function PrivateEquityPage() {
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
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(139, 92, 246, 0.3); }
          50% { box-shadow: 0 0 40px rgba(139, 92, 246, 0.5); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes gradient-rotate {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .nav-dropdown { position: relative; }
        .nav-dropdown:hover .dropdown-menu { opacity: 1; visibility: visible; transform: translateY(0); }
        .dropdown-menu { position: absolute; top: 100%; left: -20px; padding-top: 12px; opacity: 0; visibility: hidden; transform: translateY(-10px); transition: all 0.3s ease; }
        .dropdown-content { background: rgba(20, 20, 30, 0.98); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 8px; min-width: 220px; backdrop-filter: blur(20px); }
        .dropdown-item { display: block; padding: 12px 16px; color: rgba(255, 255, 255, 0.7); text-decoration: none; font-family: 'Inter', sans-serif; font-size: 14px; border-radius: 8px; transition: all 0.2s ease; }
        .dropdown-item:hover { background: rgba(139, 92, 246, 0.1); color: #ffffff; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .portfolio-grid { grid-template-columns: 1fr !important; }
          .approach-grid { grid-template-columns: 1fr !important; }
          .companies-grid { 
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 12px !important;
          }
          .companies-grid > div { 
            padding: 28px 16px !important;
          }
          .philosophy-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
          .section-padding { padding-left: 20px !important; padding-right: 20px !important; }
          .hero-content { padding: 120px 20px 60px !important; }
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
      
      {/* Portfolio Showcase */}
      <PortfolioShowcase />
      
      {/* Our Approach */}
      <ApproachSection />
      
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
          <div style={{ background: '#f0f0f0', borderRadius: '8px', padding: '8px 12px' }}>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '18px', color: '#0a0a0f' }}>A1C</span>
          </div>
          <span className="desktop-nav" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 500, fontSize: '18px', color: '#ffffff' }}>Capital Management</span>
        </a>
        
        <div className="desktop-nav" style={{ display: 'flex', gap: '36px', alignItems: 'center' }}>
          <div className="nav-dropdown">
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
              Investments
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" style={{ opacity: 0.5 }}><path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" fill="none"/></svg>
            </span>
            <div className="dropdown-menu">
              <div className="dropdown-content">
                {investmentLinks.map((link) => (<a key={link.href} href={link.href} className="dropdown-item">{link.label}</a>))}
              </div>
            </div>
          </div>
          <a href="/team" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}>Our Team</a>
          <a href="/contact" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}>Contact</a>
          <a href="/" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none', padding: '6px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px' }}>Home</a>
        </div>

        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ display: 'none', background: 'none', border: 'none', color: '#fff', fontSize: '24px', cursor: 'pointer', padding: '8px' }}>
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="mobile-menu-overlay" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(10, 10, 15, 0.98)', zIndex: 999, padding: '100px 24px 40px', overflowY: 'auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ marginBottom: '16px' }}><span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Investments</span></div>
            {investmentLinks.map((link) => (<a key={link.href} href={link.href} style={{ fontFamily: 'Outfit, sans-serif', fontSize: '20px', fontWeight: 400, color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', padding: '12px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>{link.label}</a>))}
            <div style={{ marginTop: '24px', marginBottom: '16px' }}><span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Company</span></div>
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
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 60%)',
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
          background: 'radial-gradient(circle, rgba(109, 40, 217, 0.12) 0%, transparent 60%)',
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
          Private{' '}
          <span style={{
            background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: 500,
          }}>Equity</span>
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
          Late-stage access to category-defining technology companies before they go public.
        </p>
        
        {/* Hero stat */}
        <div style={{
          display: 'inline-block',
          padding: '32px 48px',
          background: 'rgba(139, 92, 246, 0.08)',
          border: '1px solid rgba(139, 92, 246, 0.2)',
          borderRadius: '20px',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
        }}>
          <div style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '56px',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '4px',
          }}>2.2x</div>
          <div style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 500,
            color: 'rgba(255, 255, 255, 0.5)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}>Portfolio Multiple</div>
        </div>
      </div>
    </section>
  );
}

// ============ PORTFOLIO SHOWCASE ============
function PortfolioShowcase() {
  const [ref, isInView] = useInViewCenter(0.2);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  
  const companies = [
    { name: 'SpaceX', image: '/images/spacex.png', invertOnHover: false, size: 50 },
    { name: 'OpenAI', image: '/images/openai.png', invertOnHover: true, size: 50 },
    { name: 'ByteDance', image: '/images/bytedance.png', invertOnHover: false, size: 50 },
    { name: 'Neuralink', image: '/images/Neuralink.png', invertOnHover: true, size: 50 },
    { name: 'Cerebras', image: '/images/cerebras.png', invertOnHover: false, size: 70 },
    { name: 'Databricks', image: '/images/databricks.png', invertOnHover: false, size: 65 },
    { name: 'Discord', image: '/images/discord.png', invertOnHover: false, size: 65 },
    { name: 'Epic Games', image: '/images/epicgames.png', invertOnHover: true, size: 65 },
    { name: 'Groq', image: '/images/groq.png', invertOnHover: false, size: 50 },
    { name: 'Flexport', image: '/images/flexport.png', invertOnHover: false, size: 50 },
  ];

  return (
    <section ref={ref} style={{
      padding: '80px 48px 120px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '1000px',
        height: '600px',
        background: 'radial-gradient(ellipse, rgba(139, 92, 246, 0.08) 0%, transparent 60%)',
        filter: 'blur(80px)',
      }} />
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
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
            color: '#8b5cf6',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}>Our Investments</span>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '42px',
            fontWeight: 400,
            color: '#ffffff',
            marginTop: '16px',
          }}>Invested in the Future</h2>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '16px',
            color: 'rgba(255, 255, 255, 0.5)',
            marginTop: '12px',
          }}>Backing category-defining companies across AI, space, and technology</p>
        </div>
        
        {/* Logo Grid */}
        <div className="companies-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '20px',
        }}>
          {companies.map((company, i) => (
            <div
              key={i}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                position: 'relative',
                padding: '40px 24px',
                background: hoveredIndex === i 
                  ? 'rgba(139, 92, 246, 0.1)' 
                  : 'rgba(255, 255, 255, 0.02)',
                border: hoveredIndex === i 
                  ? '1px solid rgba(139, 92, 246, 0.3)' 
                  : '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '20px',
                textAlign: 'center',
                cursor: 'pointer',
                opacity: isInView ? 1 : 0,
                transform: isInView 
                  ? (hoveredIndex === i ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)')
                  : 'translateY(40px) scale(0.95)',
                transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.05 + i * 0.05}s`,
                animation: hoveredIndex === i ? 'pulse-glow 2s ease-in-out infinite' : 'none',
              }}
            >
              {/* Company Logo */}
              <div style={{
                width: '100%',
                height: '70px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                padding: '0 12px',
              }}>
                <img 
                  src={company.image} 
                  alt={company.name}
                  style={{
                    maxWidth: '100%',
                    maxHeight: `${company.size}px`,
                    objectFit: 'contain',
                    filter: company.invertOnHover ? 'invert(1)' : 'none',
                    transition: 'all 0.3s ease',
                  }}
                />
              </div>
              
              {/* Hover indicator */}
              <div style={{
                position: 'absolute',
                bottom: '12px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '40px',
                height: '3px',
                borderRadius: '2px',
                background: 'linear-gradient(90deg, #8b5cf6, #6d28d9)',
                opacity: hoveredIndex === i ? 1 : 0,
                transition: 'opacity 0.3s ease',
              }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ APPROACH SECTION ============
function ApproachSection() {
  const [ref, isInView] = useInViewCenter(0.3);
  
  const pillars = [
    {
      title: 'Late-Stage Focus',
      description: 'We target companies in their final private rounds — established business models, clear path to liquidity, reduced early-stage risk.',
      icon: '◉',
    },
    {
      title: 'Technology Moats',
      description: 'Every investment must have defensible intellectual property or network effects that are not easily replicable by competitors.',
      icon: '⬡',
    },
    {
      title: 'Relationship Access',
      description: 'A decade of cultivating relationships with leading VCs and funds through our entrepreneurial journey provides privileged deal flow.',
      icon: '◈',
    },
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
            color: '#8b5cf6',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}>Our Approach</span>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '42px',
            fontWeight: 400,
            color: '#ffffff',
            marginTop: '16px',
          }}>Investment Philosophy</h2>
        </div>
        
        {/* Pillars */}
        <div className="philosophy-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '32px',
        }}>
          {pillars.map((pillar, i) => (
            <div
              key={i}
              style={{
                padding: '48px 40px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '24px',
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(40px)',
                transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + i * 0.15}s`,
              }}
            >
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: 'rgba(139, 92, 246, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px',
                fontSize: '24px',
                color: '#8b5cf6',
              }}>{pillar.icon}</div>
              
              <h3 style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '24px',
                fontWeight: 500,
                color: '#ffffff',
                marginBottom: '12px',
              }}>{pillar.title}</h3>
              
              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '15px',
                lineHeight: 1.7,
                color: 'rgba(255, 255, 255, 0.55)',
              }}>{pillar.description}</p>
            </div>
          ))}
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
      padding: '80px 32px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(109, 40, 217, 0.04) 100%)',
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
        }}>Interested in private markets?</h2>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '17px',
          lineHeight: 1.7,
          color: 'rgba(255, 255, 255, 0.5)',
          marginBottom: '36px',
        }}>Let's discuss how our Private Equity strategy can provide access to exceptional pre-IPO opportunities.</p>
        <a href="/contact" style={{
          display: 'inline-block',
          padding: '16px 36px',
          borderRadius: '10px',
          border: 'none',
          background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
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
