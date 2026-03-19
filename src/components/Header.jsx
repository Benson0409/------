import { useState, useEffect, useRef } from 'react';
import { useScrollSpy } from './utils';
import './Header.css';

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const lastScrollY = useRef(0);

  const navIds = ['hero', 'services', 'environment', 'why-us', 'gallery'];
  const activeNavId = useScrollSpy(navIds, 150);

  useEffect(() => {
    let scrollTimeout;
    let ticking = false;
    let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;

    const updateHeader = () => {
      if (typeof window === 'undefined') return;
      const currentScrollY = window.scrollY;

      // Show header if scrolling up, or if at the very top
      if (currentScrollY < lastScrollY || currentScrollY <= 80) {
        setShowHeader(true);
      } 
      // Hide header if scrolling down and past 80px
      else if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowHeader(false);
      }

      lastScrollY = currentScrollY > 0 ? currentScrollY : 0;
      ticking = false;

      // Reactivate header after 500ms of no scrolling, unless we are currently interacting
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setShowHeader(true);
      }, 500);
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className={`header ${showHeader ? '' : 'hidden'}`}>
        <a href="#" className="brand-logo" onClick={closeMobileMenu}>
          <span className="material-symbols-outlined brand-icon">child_care</span>
          愛兒家專業保母
        </a>
        
        <nav className="nav-links">
          <a href="#services" className={`nav-link ${activeNavId === 'services' ? 'active' : ''}`}>育兒服務</a>
          <a href="#environment" className={`nav-link ${activeNavId === 'environment' ? 'active' : ''}`}>環境介紹</a>
          <a href="#why-us" className={`nav-link ${activeNavId === 'why-us' ? 'active' : ''}`}>保母團隊</a>
          <a href="#gallery" className={`nav-link ${activeNavId === 'gallery' ? 'active' : ''}`}>成長足跡</a>
        </nav>
        
        <a href="#contact" className="header-btn">預約參觀</a>
        
        <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>
      </header>

      <div className={`mobile-nav-overlay ${isMobileMenuOpen ? 'open' : ''}`}>
        <a href="#services" onClick={closeMobileMenu}>育兒服務</a>
        <a href="#environment" onClick={closeMobileMenu}>環境介紹</a>
        <a href="#why-us" onClick={closeMobileMenu}>保母團隊</a>
        <a href="#gallery" onClick={closeMobileMenu}>成長足跡</a>
        <a href="#contact" onClick={closeMobileMenu} style={{ color: 'var(--color-terracotta)' }}>預約參觀</a>
      </div>
    </>
  );
};
