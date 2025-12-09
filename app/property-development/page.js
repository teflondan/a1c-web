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

export default function PropertyDevelopmentPage() {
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
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 30px rgba(245, 158, 11, 0.2); }
          50% { box-shadow: 0 0 50px rgba(245, 158, 11, 0.4); }
        }
        .nav-dropdown { position: relative; }
        .nav-dropdown:hover .dropdown-menu { opacity: 1; visibility: visible; transform: translateY(0); }
        .dropdown-menu { position: absolute; top: 100%; left: -20px; padding-top: 12px; opacity: 0; visibility: hidden; transform: translateY(-10px); transition: all 0.3s ease; }
        .dropdown-content { background: rgba(20, 20, 30, 0.98); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 8px; min-width: 220px; backdrop-filter: blur(20px); }
        .dropdown-item { display: block; padding: 12px 16px; color: rgba(255, 255, 255, 0.7); text-decoration: none; font-family: 'Inter', sans-serif; font-size: 14px; border-radius: 8px; transition: all 0.2s ease; }
        .dropdown-item:hover { background: rgba(245, 158, 11, 0.1); color: #ffffff; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .projects-grid { grid-template-columns: 1fr !important; }
          .active-grid { grid-template-columns: 1fr !important; }
          .pipeline-grid { grid-template-columns: 1fr !important; }
          .edge-grid { grid-template-columns: 1fr !important; }
          .completed-card { flex-direction: column !important; align-items: flex-start !important; gap: 24px !important; }
          .completed-card .return-box { align-self: flex-start !important; }
          .section-padding { padding: 60px 20px !important; }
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
      
      {/* Projects */}
      <ProjectsSection />
      
      {/* Our Edge */}
      <EdgeSection />
      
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
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.12) 0%, transparent 60%)',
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
          background: 'radial-gradient(circle, rgba(217, 119, 6, 0.10) 0%, transparent 60%)',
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
          Property{' '}
          <span style={{
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: 500,
          }}>Development</span>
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
          Strategic real estate development in high-growth markets, with direct supply chain advantages that drive superior returns.
        </p>
        
        {/* Hero stat */}
        <div style={{
          display: 'inline-block',
          padding: '32px 48px',
          background: 'rgba(245, 158, 11, 0.08)',
          border: '1px solid rgba(245, 158, 11, 0.2)',
          borderRadius: '20px',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
        }}>
          <div style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '56px',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '4px',
          }}>30%</div>
          <div style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 500,
            color: 'rgba(255, 255, 255, 0.5)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}>IRR</div>
        </div>
      </div>
    </section>
  );
}

// ============ PROJECTS SECTION ============
function ProjectsSection() {
  const [ref, isInView] = useInViewCenter(0.2);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  
  const completedProjects = [
    {
      location: 'Sydney',
      type: 'Luxury Duplex',
      description: 'Premium duplex development in high-end suburb with bespoke finishes and prime location.',
      expectedReturn: '29%',
    },
  ];
  
  const activeProjects = [
    {
      location: 'Sydney',
      type: 'Luxury Single Dwelling',
      description: 'Standalone luxury residence targeting discerning buyers seeking exclusivity and premium craftsmanship.',
      expectedReturn: '25%',
    },
    {
      location: 'Melbourne',
      type: 'Luxury Duplex',
      description: 'High-end duplex project in sought-after Melbourne suburb with premium finishes throughout.',
      expectedReturn: '30%',
    },
    {
      location: 'Melbourne',
      type: 'Luxury Semi-Detached',
      description: 'Semi-detached luxury development offering premium living with shared architectural vision.',
      expectedReturn: '20%',
    },
  ];
  
  const pipelineProjects = [
    {
      location: 'Dubai',
      type: 'Villa Renovation',
      description: 'Complete renovation and resale of premium villa property in a high-demand market.',
      status: 'Acquisition Stage',
      expectedReturn: '25%',
    },
    {
      location: 'Melbourne',
      type: 'Commercial JV',
      description: 'Joint venture warehouse business park development with 10+ warehouse units.',
      status: 'Acquisition Stage',
      expectedReturn: '30%',
    },
  ];

  return (
    <section ref={ref} style={{
      padding: '80px 48px 120px',
      position: 'relative',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Completed Projects */}
        <div style={{
          marginBottom: '60px',
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '32px',
          }}>
            <div style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: '#10b981',
              boxShadow: '0 0 12px rgba(16, 185, 129, 0.6)',
            }} />
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              color: '#10b981',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}>Completed</span>
          </div>
          
          {completedProjects.map((project, i) => (
            <div
              key={i}
              className="completed-card"
              onMouseEnter={() => setHoveredIndex(`completed-${i}`)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                padding: '40px',
                background: hoveredIndex === `completed-${i}` 
                  ? 'rgba(16, 185, 129, 0.06)' 
                  : 'rgba(255, 255, 255, 0.02)',
                border: hoveredIndex === `completed-${i}` 
                  ? '1px solid rgba(16, 185, 129, 0.3)' 
                  : '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transition: 'all 0.4s ease',
              }}
            >
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '8px',
                }}>
                  <h3 style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: '28px',
                    fontWeight: 500,
                    color: '#ffffff',
                  }}>{project.location}</h3>
                  <span style={{
                    padding: '4px 10px',
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid rgba(16, 185, 129, 0.4)',
                    borderRadius: '6px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '11px',
                    fontWeight: 600,
                    color: '#10b981',
                  }}>✓ Completed</span>
                </div>
                <span style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#f59e0b',
                }}>{project.type}</span>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px',
                  lineHeight: 1.6,
                  color: 'rgba(255, 255, 255, 0.5)',
                  marginTop: '12px',
                  maxWidth: '500px',
                }}>{project.description}</p>
              </div>
              
              <div className="return-box" style={{
                textAlign: 'center',
                padding: '24px 36px',
                background: 'rgba(16, 185, 129, 0.1)',
                borderRadius: '16px',
              }}>
                <div style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: '42px',
                  fontWeight: 600,
                  color: '#10b981',
                  marginBottom: '4px',
                }}>{project.expectedReturn}</div>
                <div style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px',
                  fontWeight: 500,
                  color: 'rgba(255, 255, 255, 0.5)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>Return</div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Active Projects */}
        <div style={{
          marginBottom: '60px',
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '32px',
          }}>
            <div style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: '#f59e0b',
              boxShadow: '0 0 12px rgba(245, 158, 11, 0.6)',
            }} />
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              color: '#f59e0b',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}>Active Projects</span>
          </div>
          
          <div className="active-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
          }}>
          {activeProjects.map((project, i) => (
            <div
              key={i}
              onMouseEnter={() => setHoveredIndex(`active-${i}`)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                padding: '36px',
                background: hoveredIndex === `active-${i}` 
                  ? 'rgba(245, 158, 11, 0.06)' 
                  : 'rgba(255, 255, 255, 0.02)',
                border: hoveredIndex === `active-${i}` 
                  ? '1px solid rgba(245, 158, 11, 0.3)' 
                  : '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '20px',
                transition: 'all 0.4s ease',
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '16px',
              }}>
                <div>
                  <h3 style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: '24px',
                    fontWeight: 500,
                    color: '#ffffff',
                    marginBottom: '4px',
                  }}>{project.location}</h3>
                  <span style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#f59e0b',
                  }}>{project.type}</span>
                </div>
              </div>
              
              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                lineHeight: 1.6,
                color: 'rgba(255, 255, 255, 0.5)',
                marginBottom: '20px',
              }}>{project.description}</p>
              
              <div style={{
                paddingTop: '16px',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <div>
                  <span style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: '32px',
                    fontWeight: 600,
                    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>{project.expectedReturn}</span>
                  <span style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    color: 'rgba(255, 255, 255, 0.4)',
                    marginLeft: '8px',
                  }}>IRR</span>
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>
        
        {/* Pipeline Projects */}
        <div style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '32px',
          }}>
            <div style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: '#6366f1',
              boxShadow: '0 0 12px rgba(99, 102, 241, 0.6)',
            }} />
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              color: '#6366f1',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}>Pipeline</span>
          </div>
          
          <div className="pipeline-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '24px',
          }}>
            {pipelineProjects.map((project, i) => (
              <div
                key={i}
                onMouseEnter={() => setHoveredIndex(`pipeline-${i}`)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  padding: '36px',
                  background: hoveredIndex === `pipeline-${i}` 
                    ? 'rgba(99, 102, 241, 0.06)' 
                    : 'rgba(255, 255, 255, 0.02)',
                  border: hoveredIndex === `pipeline-${i}` 
                    ? '1px solid rgba(99, 102, 241, 0.3)' 
                    : '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '20px',
                  transition: 'all 0.4s ease',
                }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '16px',
                }}>
                  <div>
                    <h4 style={{
                      fontFamily: 'Outfit, sans-serif',
                      fontSize: '24px',
                      fontWeight: 500,
                      color: '#ffffff',
                      marginBottom: '4px',
                    }}>{project.location}</h4>
                    <span style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: '#6366f1',
                    }}>{project.type}</span>
                  </div>
                  <span style={{
                    padding: '4px 10px',
                    background: 'rgba(99, 102, 241, 0.1)',
                    borderRadius: '6px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '11px',
                    fontWeight: 600,
                    color: '#6366f1',
                  }}>{project.status}</span>
                </div>
                
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px',
                  lineHeight: 1.6,
                  color: 'rgba(255, 255, 255, 0.5)',
                  marginBottom: '20px',
                }}>{project.description}</p>
                
                <div style={{
                  paddingTop: '16px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                }}>
                  <span style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: '28px',
                    fontWeight: 600,
                    color: '#ffffff',
                  }}>{project.expectedReturn}</span>
                  <span style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    color: 'rgba(255, 255, 255, 0.4)',
                    marginLeft: '8px',
                  }}>Target IRR</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ EDGE SECTION ============
function EdgeSection() {
  const [ref, isInView] = useInViewCenter(0.3);

  return (
    <section ref={ref} style={{
      padding: '80px 32px',
      position: 'relative',
      background: 'rgba(255, 255, 255, 0.01)',
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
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
            color: '#f59e0b',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}>Competitive Advantage</span>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '42px',
            fontWeight: 400,
            color: '#ffffff',
            marginTop: '16px',
          }}>Our Edge</h2>
        </div>
        
        {/* Edge Cards */}
        <div className="edge-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '24px',
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
        }}>
          {/* Expert Team */}
          <div style={{
            padding: '40px',
            background: 'rgba(245, 158, 11, 0.04)',
            border: '1px solid rgba(245, 158, 11, 0.1)',
            borderRadius: '24px',
          }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              background: 'rgba(245, 158, 11, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              marginBottom: '20px',
              color: '#f59e0b',
              fontWeight: 600,
            }}>◆</div>
            <h3 style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: '24px',
              fontWeight: 500,
              color: '#ffffff',
              marginBottom: '12px',
            }}>Expert Team</h3>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '15px',
              lineHeight: 1.7,
              color: 'rgba(255, 255, 255, 0.55)',
            }}>Dedicated specialists covering every aspect of the development lifecycle, from design through to completion.</p>
          </div>
          
          {/* Direct Supply Chain Access */}
          <div style={{
            padding: '40px',
            background: 'rgba(245, 158, 11, 0.04)',
            border: '1px solid rgba(245, 158, 11, 0.1)',
            borderRadius: '24px',
          }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              background: 'rgba(245, 158, 11, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              marginBottom: '20px',
              color: '#f59e0b',
              fontWeight: 600,
            }}>◆</div>
            <h3 style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: '24px',
              fontWeight: 500,
              color: '#ffffff',
              marginBottom: '12px',
            }}>Direct Supply Chain Access</h3>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '15px',
              lineHeight: 1.7,
              color: 'rgba(255, 255, 255, 0.55)',
            }}>Wholesale pricing direct from manufacturers, significantly reducing build costs while maintaining luxury-grade finishes.</p>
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
      padding: '80px 32px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(217, 119, 6, 0.04) 100%)',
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
        }}>Interested in property development?</h2>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '17px',
          lineHeight: 1.7,
          color: 'rgba(255, 255, 255, 0.5)',
          marginBottom: '36px',
        }}>Let's discuss how our Property Development strategy can deliver strong returns through strategic real estate investments.</p>
        <a href="/contact" style={{
          display: 'inline-block',
          padding: '16px 36px',
          borderRadius: '10px',
          border: 'none',
          background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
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
