"use client";
import React, { useState, useEffect } from 'react';

export default function DisclosuresPage() {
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
        }}>Disclosures</h1>
        
        <div style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '15px',
          lineHeight: 1.8,
          color: 'rgba(255, 255, 255, 0.6)',
        }}>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '24px', fontWeight: 500, color: '#ffffff', marginTop: '40px', marginBottom: '16px' }}>
            Important Information
          </h2>
          <p style={{ marginBottom: '16px' }}>
            The information provided on this website is for general informational purposes only and does not constitute investment advice, financial advice, trading advice, or any other sort of advice. A1C Capital Management does not recommend that any investment should be bought, sold, or held by you.
          </p>
          
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '24px', fontWeight: 500, color: '#ffffff', marginTop: '40px', marginBottom: '16px' }}>
            Risk Disclosure
          </h2>
          <p style={{ marginBottom: '16px' }}>
            Investing involves risk, including the possible loss of principal. Past performance does not guarantee future results. The value of investments may fluctuate, and investors may not get back the amount originally invested.
          </p>
          
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '24px', fontWeight: 500, color: '#ffffff', marginTop: '40px', marginBottom: '16px' }}>
            Performance Information
          </h2>
          <p style={{ marginBottom: '16px' }}>
            Any performance data shown represents past performance and is not indicative of future results. Returns may vary based on market conditions and individual circumstances. All investments carry inherent risks.
          </p>
          
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '24px', fontWeight: 500, color: '#ffffff', marginTop: '40px', marginBottom: '16px' }}>
            Accredited Investors
          </h2>
          <p style={{ marginBottom: '16px' }}>
            Certain investment opportunities may only be available to accredited investors as defined by applicable securities regulations. Prospective investors should consult with their financial, legal, and tax advisors before making any investment decisions.
          </p>
          
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '24px', fontWeight: 500, color: '#ffffff', marginTop: '40px', marginBottom: '16px' }}>
            No Offer or Solicitation
          </h2>
          <p style={{ marginBottom: '16px' }}>
            Nothing on this website constitutes an offer to sell or a solicitation of an offer to buy any securities. Any such offer or solicitation will be made only by means of a confidential offering memorandum and in accordance with applicable securities laws.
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
