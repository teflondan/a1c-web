"use client";
import React, { useState, useEffect } from 'react';

export default function PrivacyPage() {
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
          .mobile-menu-overlay { display: none !important; }
        }
      `}</style>
      
      <Navigation scrollY={scrollY} />
      
      <main style={{ padding: '120px 24px 80px', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{
          fontFamily: 'Outfit, sans-serif',
          fontSize: '42px',
          fontWeight: 400,
          color: '#ffffff',
          marginBottom: '32px',
        }}>Privacy Policy</h1>
        
        <div style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '15px',
          lineHeight: 1.8,
          color: 'rgba(255, 255, 255, 0.6)',
        }}>
          <p style={{ marginBottom: '24px' }}>
            <strong style={{ color: '#ffffff' }}>Last updated:</strong> January 2025
          </p>
          
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '24px', fontWeight: 500, color: '#ffffff', marginTop: '40px', marginBottom: '16px' }}>
            Information We Collect
          </h2>
          <p style={{ marginBottom: '16px' }}>
            A1C Capital Management ("we," "us," or "our") collects information you provide directly to us, such as when you contact us, subscribe to our communications, or engage with our services. This may include your name, email address, phone number, and any other information you choose to provide.
          </p>
          
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '24px', fontWeight: 500, color: '#ffffff', marginTop: '40px', marginBottom: '16px' }}>
            How We Use Your Information
          </h2>
          <p style={{ marginBottom: '16px' }}>
            We use the information we collect to provide, maintain, and improve our services, to communicate with you about opportunities and updates, and to comply with legal obligations.
          </p>
          
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '24px', fontWeight: 500, color: '#ffffff', marginTop: '40px', marginBottom: '16px' }}>
            Information Sharing
          </h2>
          <p style={{ marginBottom: '16px' }}>
            We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as required by law or to trusted partners who assist us in operating our business.
          </p>
          
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '24px', fontWeight: 500, color: '#ffffff', marginTop: '40px', marginBottom: '16px' }}>
            Data Security
          </h2>
          <p style={{ marginBottom: '16px' }}>
            We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
          </p>
          
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '24px', fontWeight: 500, color: '#ffffff', marginTop: '40px', marginBottom: '16px' }}>
            Contact Us
          </h2>
          <p style={{ marginBottom: '16px' }}>
            If you have any questions about this Privacy Policy, please contact us at <a href="mailto:dan@a1c.capital" style={{ color: '#3b82f6' }}>dan@a1c.capital</a>.
          </p>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

function Navigation({ scrollY }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '12px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(10, 10, 15, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
      }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{ background: '#f0f0f0', borderRadius: '8px', padding: '8px 12px' }}>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '18px', color: '#0a0a0f' }}>A1C</span>
          </div>
          <span className="desktop-nav" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 500, fontSize: '18px', color: '#ffffff' }}>Capital Management</span>
        </a>
        <div className="desktop-nav" style={{ display: 'flex', gap: '24px' }}>
          <a href="/" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none', padding: '6px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px' }}>Home</a>
        </div>
        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ display: 'none', background: 'none', border: 'none', color: '#fff', fontSize: '24px', cursor: 'pointer', padding: '8px' }}>
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </nav>
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(10, 10, 15, 0.98)', zIndex: 999, padding: '100px 24px 40px' }}>
          <a href="/" style={{ fontFamily: 'Outfit, sans-serif', fontSize: '20px', fontWeight: 400, color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', padding: '12px 0', display: 'block', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>Home</a>
          <a href="/contact" style={{ fontFamily: 'Outfit, sans-serif', fontSize: '20px', fontWeight: 400, color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', padding: '12px 0', display: 'block', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>Contact</a>
        </div>
      )}
    </>
  );
}

function Footer() {
  return (
    <footer style={{ padding: '32px', borderTop: '1px solid rgba(255, 255, 255, 0.05)', textAlign: 'center' }}>
      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: 'rgba(255, 255, 255, 0.3)' }}>
        © 2025 A1C Capital Management. All rights reserved.
      </span>
    </footer>
  );
}
