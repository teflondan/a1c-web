"use client";
import React, { useState, useEffect } from 'react';

export default function ContactPage() {
  const [scrollY, setScrollY] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    
    // Create mailto link with form data
    const subject = encodeURIComponent(`A1C Capital Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company || 'Not provided'}\n\nMessage:\n${formData.message}`
    );
    
    // Open email client
    window.location.href = `mailto:dan@a1c.capital?subject=${subject}&body=${body}`;
    
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 500);
  };

  return (
    <div style={{
      background: '#0a0a0f',
      minHeight: '100vh',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        input::placeholder, textarea::placeholder { color: rgba(255, 255, 255, 0.3); }
        input:focus, textarea:focus {
          outline: none;
          border-color: rgba(59, 130, 246, 0.5) !important;
          background: rgba(59, 130, 246, 0.05) !important;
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
          .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .contact-info { margin-top: 0 !important; }
          .site-footer { padding: 24px 20px !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
          .mobile-menu-overlay { display: none !important; }
        }
      `}</style>
      
      <Navigation scrollY={scrollY} />
      
      {/* Compact Hero + Form Layout */}
      <section style={{
        minHeight: '100vh',
        padding: '100px 24px 60px',
        display: 'flex',
        alignItems: 'center',
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
          <div className="contact-grid" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 380px',
            gap: '60px',
            alignItems: 'start',
          }}>
            {/* Form */}
            <div>
              <h1 style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '42px',
                fontWeight: 400,
                color: '#ffffff',
                marginBottom: '12px',
              }}>
                Get in <span style={{
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>Touch</span>
              </h1>
              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '16px',
                color: 'rgba(255, 255, 255, 0.5)',
                marginBottom: '32px',
              }}>Let's discuss how we can help you achieve your investment goals.</p>
              
              {!submitted ? (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 500, color: 'rgba(255, 255, 255, 0.5)', marginBottom: '6px' }}>Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                        style={{
                          width: '100%',
                          padding: '14px 16px',
                          background: 'rgba(255, 255, 255, 0.03)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '10px',
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '14px',
                          color: '#ffffff',
                        }}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 500, color: 'rgba(255, 255, 255, 0.5)', marginBottom: '6px' }}>Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                        style={{
                          width: '100%',
                          padding: '14px 16px',
                          background: 'rgba(255, 255, 255, 0.03)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '10px',
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '14px',
                          color: '#ffffff',
                        }}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 500, color: 'rgba(255, 255, 255, 0.5)', marginBottom: '6px' }}>Company (Optional)</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '10px',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '14px',
                        color: '#ffffff',
                      }}
                      placeholder="Your company"
                    />
                  </div>
                  
                  <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 500, color: 'rgba(255, 255, 255, 0.5)', marginBottom: '6px' }}>Message</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      required
                      rows={4}
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '10px',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '14px',
                        color: '#ffffff',
                        resize: 'vertical',
                      }}
                      placeholder="Tell us about your investment interests..."
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={sending}
                    style={{
                      padding: '14px 36px',
                      borderRadius: '10px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '14px',
                      fontWeight: 600,
                      color: '#ffffff',
                      cursor: 'pointer',
                      opacity: sending ? 0.7 : 1,
                    }}
                  >
                    {sending ? 'Opening email...' : 'Send Message'}
                  </button>
                </form>
              ) : (
                <div style={{
                  padding: '40px',
                  background: 'rgba(16, 185, 129, 0.05)',
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                  borderRadius: '16px',
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: '28px', marginBottom: '12px' }}>✓</div>
                  <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '24px', fontWeight: 500, color: '#ffffff', marginBottom: '8px' }}>Email Ready</h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: 'rgba(255, 255, 255, 0.6)' }}>Your email client should have opened. Send the email to complete your inquiry.</p>
                </div>
              )}
            </div>
            
            {/* Info Cards */}
            <div className="contact-info" style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '68px' }}>
              {/* Singapore */}
              <div style={{
                padding: '24px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '16px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px rgba(16, 185, 129, 0.5)' }} />
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 600, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Headquarters</span>
                </div>
                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '20px', fontWeight: 500, color: '#ffffff', marginBottom: '8px' }}>Singapore</h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', lineHeight: 1.6, color: 'rgba(255, 255, 255, 0.5)' }}>
                  6 Shenton Way<br />OUE Downtown 1<br />Singapore 068809
                </p>
              </div>
              
              {/* Dubai */}
              <div style={{
                padding: '24px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '16px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b', boxShadow: '0 0 8px rgba(245, 158, 11, 0.5)' }} />
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 600, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Coming Soon</span>
                </div>
                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '20px', fontWeight: 500, color: '#ffffff', marginBottom: '8px' }}>Dubai</h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'rgba(255, 255, 255, 0.4)' }}>Office opening soon</p>
              </div>
              
              {/* Social */}
              <div>
                <h4 style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>Connect With Us</h4>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <a href="https://www.linkedin.com/company/a1c/" target="_blank" rel="noopener noreferrer" style={{
                    width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255, 255, 255, 0.6)', textDecoration: 'none',
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </a>
                  <a href="https://x.com/a1ccap" target="_blank" rel="noopener noreferrer" style={{
                    width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255, 255, 255, 0.6)', textDecoration: 'none',
                  }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  </a>
                  <a href="https://www.instagram.com/danynaqvi/" target="_blank" rel="noopener noreferrer" style={{
                    width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255, 255, 255, 0.6)', textDecoration: 'none',
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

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
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, padding: '12px 24px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: 'rgba(10, 10, 15, 0.95)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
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
          <a href="/team" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}>Our Team</a>
          <a href="/contact" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: '#ffffff', textDecoration: 'none' }}>Contact</a>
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

function Footer() {
  return (
    <footer className="site-footer" style={{ padding: '24px 32px', borderTop: '1px solid rgba(255, 255, 255, 0.05)', textAlign: 'center' }}>
      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: 'rgba(255, 255, 255, 0.3)' }}>
        © 2025 A1C Capital Management. All rights reserved.
      </span>
    </footer>
  );
}
