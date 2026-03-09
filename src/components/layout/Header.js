'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import {
  Search, Menu, X, Globe, Bell, User, ChevronDown,
  Briefcase, Building2, GraduationCap, BookOpen, MessageCircle, Bot, Wrench
} from 'lucide-react';

const NAV_LINKS = [
  { href: '/govt-jobs', label: 'Govt Jobs', labelHi: 'सरकारी नौकरी', icon: Building2, color: 'var(--success)' },
  { href: '/private-jobs', label: 'Private Jobs', labelHi: 'प्राइवेट जॉब', icon: Briefcase, color: 'var(--private-blue)' },
  { href: '/exams', label: 'Exams', labelHi: 'परीक्षाएं', icon: GraduationCap, color: 'var(--secondary)' },
  { href: '/preparation', label: 'Preparation', labelHi: 'तैयारी', icon: BookOpen, color: '#6A1B9A' },
  { href: '/career-guide', label: 'Career Guide', labelHi: 'करियर गाइड', icon: Bot, color: 'var(--primary)' },
  { href: '/tools', label: 'Tools', labelHi: 'टूल्स', icon: Wrench, color: '#E65100' },
];

export default function Header() {
  const { language, toggleLanguage, isAuthenticated, user, searchQuery, setSearchQuery } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="header">
      {/* Top Bar */}
      <div className="header-top">
        <div className="container flex-between">
          <span className="header-top-text">
            {language === 'hi' ? '🇮🇳 भारत की #1 करियर प्लेटफॉर्म — सरकारी से प्राइवेट तक' : '🇮🇳 India\'s #1 Career Platform — Govt to Private'}
          </span>
          <div className="header-top-actions">
            <button onClick={toggleLanguage} className="lang-toggle" aria-label="Toggle language">
              <Globe size={14} />
              <span>{language === 'hi' ? 'English' : 'हिंदी'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="header-main">
        <div className="container flex-between">
          {/* Logo */}
          <Link href="/" className="header-logo">
            <span className="logo-icon">🚀</span>
            <div className="logo-text">
              <span className="logo-name">CareerSarthi<span className="logo-360">360</span></span>
              <span className="logo-tagline">{language === 'hi' ? 'हर नौकरी का साथी' : 'Your Career Partner'}</span>
            </div>
          </Link>

          {/* Search Bar */}
          <div className={`header-search ${searchFocused ? 'focused' : ''}`}>
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder={language === 'hi' ? 'वैकेंसी, एग्जाम, कंपनी खोजें...' : 'Search vacancies, exams, companies...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="search-input"
            />
          </div>

          {/* Right Actions */}
          <div className="header-actions">
            <Link href="/chatbot" className="header-action-btn saarthi-btn">
              <MessageCircle size={18} />
              <span>{language === 'hi' ? 'सारथी' : 'Saarthi'}</span>
            </Link>

            {isAuthenticated ? (
              <>
                <Link href="/notifications" className="header-action-btn">
                  <Bell size={18} />
                  <span className="notif-badge">3</span>
                </Link>
                <Link href="/dashboard" className="header-action-btn user-btn">
                  <User size={18} />
                  <span>{user?.name?.split(' ')[0] || 'Dashboard'}</span>
                </Link>
              </>
            ) : (
              <Link href="/login" className="btn btn-primary btn-sm">
                {language === 'hi' ? 'लॉगिन करें' : 'Login'}
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="header-nav">
        <div className="container">
          <div className="nav-links">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link">
                <link.icon size={16} style={{ color: link.color }} />
                <span>{language === 'hi' ? link.labelHi : link.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <div className="mobile-search">
            <Search size={18} />
            <input
              type="text"
              placeholder={language === 'hi' ? 'खोजें...' : 'Search...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="mobile-links">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="mobile-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <link.icon size={20} style={{ color: link.color }} />
                <span>{language === 'hi' ? link.labelHi : link.label}</span>
              </Link>
            ))}
            <div className="mobile-divider" />
            <Link href="/chatbot" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
              <MessageCircle size={20} style={{ color: 'var(--primary)' }} />
              <span>{language === 'hi' ? 'AI सारथी से बात करें' : 'Chat with Saarthi AI'}</span>
            </Link>
            {!isAuthenticated && (
              <>
                <Link href="/login" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
                  <User size={20} />
                  <span>{language === 'hi' ? 'लॉगिन / रजिस्टर' : 'Login / Register'}</span>
                </Link>
              </>
            )}
            {isAuthenticated && (
              <>
                <Link href="/dashboard" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
                  <User size={20} />
                  <span>Dashboard</span>
                </Link>
              </>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: var(--bg-white);
          box-shadow: 0 2px 8px rgba(0,0,0,0.06);
        }
        .header-top {
          background: var(--primary-dark);
          color: white;
          padding: 6px 0;
          font-size: 0.8rem;
        }
        .header-top-text { opacity: 0.9; font-size: 0.75rem; }
        .lang-toggle {
          display: flex;
          align-items: center;
          gap: 4px;
          background: rgba(255,255,255,0.15);
          border: 1px solid rgba(255,255,255,0.3);
          color: white;
          padding: 3px 10px;
          border-radius: 20px;
          cursor: pointer;
          font-size: 0.75rem;
          transition: background 0.2s;
        }
        .lang-toggle:hover { background: rgba(255,255,255,0.25); }
        .header-main { padding: 12px 0; }
        .header-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: inherit;
        }
        .logo-icon { font-size: 1.8rem; }
        .logo-text { display: flex; flex-direction: column; }
        .logo-name {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 1.4rem;
          color: var(--primary);
          line-height: 1.1;
        }
        .logo-360 { color: var(--secondary); }
        .logo-tagline { font-size: 0.65rem; color: var(--text-muted); }
        .header-search {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--bg-primary);
          border: 2px solid var(--border);
          border-radius: var(--radius-full);
          padding: 8px 16px;
          width: 420px;
          max-width: 100%;
          transition: all 0.3s ease;
        }
        .header-search.focused {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(26,35,126,0.1);
        }
        .search-icon { color: var(--text-muted); flex-shrink: 0; }
        .search-input {
          border: none;
          background: none;
          outline: none;
          width: 100%;
          font-size: 0.9rem;
          font-family: var(--font-body);
          color: var(--text-primary);
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .header-action-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: var(--radius-md);
          text-decoration: none;
          color: var(--text-secondary);
          font-size: 0.85rem;
          font-weight: 500;
          transition: all 0.2s;
          position: relative;
        }
        .header-action-btn:hover {
          background: var(--bg-primary);
          color: var(--primary);
        }
        .saarthi-btn {
          background: linear-gradient(135deg, rgba(26,35,126,0.08), rgba(255,111,0,0.08));
          color: var(--primary);
          font-weight: 600;
        }
        .notif-badge {
          position: absolute;
          top: 2px;
          right: 2px;
          background: #D32F2F;
          color: white;
          font-size: 0.6rem;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }
        .mobile-menu-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-primary);
          padding: 4px;
        }
        .header-nav {
          background: var(--bg-white);
          border-top: 1px solid var(--border-light);
        }
        .nav-links {
          display: flex;
          gap: 4px;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }
        .nav-links::-webkit-scrollbar { display: none; }
        .nav-link {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 16px;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-secondary);
          text-decoration: none;
          white-space: nowrap;
          border-bottom: 2px solid transparent;
          transition: all 0.2s;
        }
        .nav-link:hover {
          color: var(--primary);
          background: rgba(26,35,126,0.03);
          border-bottom-color: var(--primary);
        }
        .mobile-menu { display: none; }

        @media (max-width: 1024px) {
          .header-search { width: 280px; }
        }
        @media (max-width: 768px) {
          .header-search { display: none; }
          .header-nav { display: none; }
          .header-action-btn:not(.saarthi-btn) span { display: none; }
          .saarthi-btn span { display: none; }
          .mobile-menu-toggle { display: block; }
          .mobile-menu {
            display: block;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: var(--bg-white);
            z-index: 200;
            padding: 20px;
            overflow-y: auto;
            animation: slideDown 0.3s ease;
          }
          @keyframes slideDown {
            from { transform: translateY(-20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .mobile-search {
            display: flex;
            align-items: center;
            gap: 10px;
            background: var(--bg-primary);
            border: 2px solid var(--border);
            border-radius: var(--radius-md);
            padding: 12px 16px;
            margin-bottom: 20px;
          }
          .mobile-search input {
            border: none;
            background: none;
            outline: none;
            width: 100%;
            font-size: 1rem;
          }
          .mobile-links {
            display: flex;
            flex-direction: column;
            gap: 4px;
          }
          .mobile-link {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 14px 16px;
            text-decoration: none;
            color: var(--text-primary);
            font-size: 1rem;
            font-weight: 500;
            border-radius: var(--radius-md);
            transition: background 0.2s;
          }
          .mobile-link:hover { background: var(--bg-primary); }
          .mobile-divider {
            height: 1px;
            background: var(--border-light);
            margin: 8px 0;
          }
        }
      `}</style>
    </header>
  );
}
