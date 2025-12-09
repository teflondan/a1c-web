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

export default function TeamPage() {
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
        .nav-dropdown { position: relative; }
        .nav-dropdown:hover .dropdown-menu { opacity: 1; visibility: visible; transform: translateY(0); }
        .dropdown-menu { position: absolute; top: 100%; left: -20px; padding-top: 12px; opacity: 0; visibility: hidden; transform: translateY(-10px); transition: all 0.3s ease; }
        .dropdown-content { background: rgba(20, 20, 30, 0.98); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 8px; min-width: 220px; backdrop-filter: blur(20px); }
        .dropdown-item { display: block; padding: 12px 16px; color: rgba(255, 255, 255, 0.7); text-decoration: none; font-family: 'Inter', sans-serif; font-size: 14px; border-radius: 8px; transition: all 0.2s ease; }
        .dropdown-item:hover { background: rgba(59, 130, 246, 0.1); color: #ffffff; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .founder-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .journey-grid { grid-template-columns: 1fr !important; }
          .section-padding { padding: 60px 20px !important; }
          .hero-content { padding: 100px 20px 40px !important; }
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
      
      {/* Founder Profile */}
      <FounderSection />
      
      {/* Journey Timeline */}
      <JourneySection />
      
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
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: 'rgba(255, 255, 255, 0.7)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
              Investments
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" style={{ opacity: 0.5 }}><path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" fill="none"/></svg>
            </span>
            <div className="dropdown-menu">
              <div className="dropdown-content">
                {investmentLinks.map((link) => (<a key={link.href} href={link.href} className="dropdown-item">{link.label}</a>))}
              </div>
            </div>
          </div>
          <a href="/team" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: '#ffffff', textDecoration: 'none' }}>Our Team</a>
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
      minHeight: '40vh',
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
          right: '20%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, transparent 60%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          animation: 'float1 25s ease-in-out infinite',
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
        padding: '120px 48px 60px',
        position: 'relative',
        zIndex: 1,
        width: '100%',
        textAlign: 'center',
      }}>
        <h1 style={{
          fontFamily: 'Outfit, sans-serif',
          fontSize: 'clamp(42px, 5vw, 64px)',
          fontWeight: 400,
          lineHeight: 1.1,
          color: '#ffffff',
          marginBottom: '20px',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
        }}>
          Our{' '}
          <span style={{
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: 500,
          }}>Team</span>
        </h1>
        
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '18px',
          lineHeight: 1.7,
          color: 'rgba(255, 255, 255, 0.55)',
          maxWidth: '600px',
          margin: '0 auto',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
        }}>
          Led by a decade of entrepreneurial experience and proven investment performance.
        </p>
      </div>
    </section>
  );
}

// ============ FOUNDER SECTION ============
function FounderSection() {
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="section-padding" style={{
      padding: '40px 24px 120px',
      position: 'relative',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div className="founder-grid" style={{
          display: 'grid',
          gridTemplateColumns: '360px 1fr',
          gap: '80px',
          alignItems: 'start',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}>
          {/* Photo placeholder */}
          <div style={{
            position: 'relative',
          }}>
            <div style={{
              width: '100%',
              aspectRatio: '3/4',
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(29, 78, 216, 0.05) 100%)',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              borderRadius: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}>
              {/* Placeholder initials */}
              <div style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '80px',
                fontWeight: 300,
                color: 'rgba(59, 130, 246, 0.3)',
              }}>DN</div>
            </div>
            
            {/* Decorative element */}
            <div style={{
              position: 'absolute',
              bottom: '-20px',
              right: '-20px',
              width: '120px',
              height: '120px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              borderRadius: '20px',
              opacity: 0.1,
              zIndex: -1,
            }} />
          </div>
          
          {/* Bio */}
          <div>
            <div style={{
              display: 'inline-block',
              padding: '6px 14px',
              background: 'rgba(59, 130, 246, 0.1)',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              borderRadius: '6px',
              marginBottom: '20px',
            }}>
              <span style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                fontWeight: 600,
                color: '#3b82f6',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>Founder & Chief Investment Officer</span>
            </div>
            
            <h2 style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: '48px',
              fontWeight: 500,
              color: '#ffffff',
              marginBottom: '24px',
            }}>Dan Naqvi</h2>
            
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '17px',
              lineHeight: 1.8,
              color: 'rgba(255, 255, 255, 0.6)',
              marginBottom: '32px',
            }}>
              Dan brings over a decade of experience building, scaling, and exiting successful ventures. From co-founding one of Australia's largest renewable energy firms — scaling it to $100M+ in revenue before a successful exit — to leading global operations across APAC, his track record speaks to both operational excellence and strategic vision.
            </p>
            
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '17px',
              lineHeight: 1.8,
              color: 'rgba(255, 255, 255, 0.6)',
              marginBottom: '40px',
            }}>
              With a proven approach to identifying market inefficiencies — delivering 531% cumulative returns investing family capital — Dan established A1C to provide investors access to unique, high-conviction opportunities across public equities, private markets, and alternative assets.
            </p>
            
            {/* Credentials */}
            <div style={{
              display: 'flex',
              gap: '16px',
              flexWrap: 'wrap',
              marginBottom: '40px',
            }}>
              <div style={{
                padding: '16px 20px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: '#a41034',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'serif',
                  fontSize: '14px',
                  fontWeight: 700,
                  color: '#ffffff',
                }}>HBS</div>
                <div>
                  <div style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    fontWeight: 600,
                    color: '#ffffff',
                  }}>Harvard Business School</div>
                  <div style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    color: 'rgba(255, 255, 255, 0.5)',
                  }}>Alternative Investments</div>
                </div>
              </div>
              
              <div style={{
                padding: '16px 20px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: '#a41034',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'serif',
                  fontSize: '14px',
                  fontWeight: 700,
                  color: '#ffffff',
                }}>HBS</div>
                <div>
                  <div style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    fontWeight: 600,
                    color: '#ffffff',
                  }}>Harvard Business School</div>
                  <div style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    color: 'rgba(255, 255, 255, 0.5)',
                  }}>Accounting & Finance</div>
                </div>
              </div>
            </div>
            
            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/in/dan-n-b5b8b133/" 
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                background: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '10px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                fontWeight: 500,
                color: '#ffffff',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ JOURNEY SECTION ============
function JourneySection() {
  const [ref, isInView] = useInViewCenter(0.2);
  
  const milestones = [
    {
      year: '2009',
      title: 'Corporate Foundation',
      description: 'Headhunted by AIG directly from university. Led technology department in Sydney.',
      icon: '🏢',
    },
    {
      year: '2012',
      title: 'Entrepreneurial Leap',
      description: 'Co-founded Renewable Energy Solutions. Scaled to $100M+ revenue and 60 employees.',
      icon: '🚀',
    },
    {
      year: '2017',
      title: 'Successful Exit',
      description: 'Exited renewable energy venture after 6 years of sustained growth.',
      icon: '✓',
    },
    {
      year: '2018',
      title: 'Global Operations',
      description: 'Joined Zookal as COO. Led APAC operations and raised $15M in funding.',
      icon: '🌏',
    },
    {
      year: '2020',
      title: 'Investment Track Record',
      description: 'Began systematic investing of family capital. Achieved 531% cumulative return by 2024.',
      icon: '📈',
    },
    {
      year: '2024',
      title: 'A1C Capital',
      description: 'Founded A1C to bring institutional-quality investment opportunities to select investors.',
      icon: '◆',
    },
  ];

  return (
    <section ref={ref} style={{
      padding: '80px 32px',
      position: 'relative',
      background: 'rgba(255, 255, 255, 0.01)',
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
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
          }}>Background</span>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '42px',
            fontWeight: 400,
            color: '#ffffff',
            marginTop: '16px',
          }}>The Journey</h2>
        </div>
        
        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'linear-gradient(180deg, rgba(59, 130, 246, 0.3), rgba(59, 130, 246, 0.1))',
            transform: 'translateX(-50%)',
          }} />
          
          {milestones.map((milestone, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '40px',
                marginBottom: i < milestones.length - 1 ? '40px' : 0,
                flexDirection: i % 2 === 0 ? 'row' : 'row-reverse',
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + i * 0.1}s`,
              }}
            >
              {/* Content */}
              <div style={{
                flex: 1,
                textAlign: i % 2 === 0 ? 'right' : 'left',
              }}>
                <div style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#3b82f6',
                  marginBottom: '8px',
                }}>{milestone.year}</div>
                <h3 style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: '20px',
                  fontWeight: 500,
                  color: '#ffffff',
                  marginBottom: '8px',
                }}>{milestone.title}</h3>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px',
                  lineHeight: 1.6,
                  color: 'rgba(255, 255, 255, 0.5)',
                }}>{milestone.description}</p>
              </div>
              
              {/* Center dot */}
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'rgba(59, 130, 246, 0.1)',
                border: '2px solid rgba(59, 130, 246, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                flexShrink: 0,
              }}>{milestone.icon}</div>
              
              {/* Empty space */}
              <div style={{ flex: 1 }} />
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
        }}>Let's connect</h2>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '17px',
          lineHeight: 1.7,
          color: 'rgba(255, 255, 255, 0.5)',
          marginBottom: '36px',
        }}>Interested in learning more about our investment approach and opportunities?</p>
        <a href="/contact" style={{
          display: 'inline-block',
          padding: '18px 40px',
          borderRadius: '10px',
          border: 'none',
          background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
          fontFamily: 'Inter, sans-serif',
          fontSize: '16px',
          fontWeight: 600,
          color: '#ffffff',
          textDecoration: 'none',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-3px)';
          e.target.style.boxShadow = '0 20px 40px -10px rgba(59, 130, 246, 0.5)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = 'none';
        }}
        >Get in Touch</a>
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
