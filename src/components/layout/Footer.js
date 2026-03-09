'use client';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import {
    MapPin, Phone, Mail, ExternalLink, Facebook, Twitter, Instagram,
    Youtube, Send, Heart
} from 'lucide-react';

const FOOTER_LINKS = {
    govtJobs: {
        title: 'Govt. Jobs',
        titleHi: 'सरकारी नौकरी',
        links: [
            { href: '/exams/upsc-civil-services-examination', label: 'UPSC CSE' },
            { href: '/exams/ssc-combined-graduate-level', label: 'SSC CGL' },
            { href: '/exams/rrb-ntpc-recruitment', label: 'Railway NTPC' },
            { href: '/exams/ibps-probationary-officer', label: 'IBPS PO' },
            { href: '/exams/nda-national-defence-academy', label: 'NDA' },
            { href: '/govt-jobs', label: 'All Govt Jobs →' },
        ]
    },
    tools: {
        title: 'Tools',
        titleHi: 'टूल्स',
        links: [
            { href: '/form-help/photo-resizer', label: 'Photo Resizer' },
            { href: '/tools/salary-calculator', label: 'Salary Calculator' },
            { href: '/tools/age-calculator', label: 'Age Calculator' },
            { href: '/tools/eligibility-checker', label: 'Eligibility Checker' },
            { href: '/form-help/document-checklist', label: 'Document Checklist' },
        ]
    },
    resources: {
        title: 'Resources',
        titleHi: 'संसाधन',
        links: [
            { href: '/preparation', label: 'Study Hub' },
            { href: '/career-guide', label: 'Career Guide' },
            { href: '/chatbot', label: 'AI Saarthi' },
            { href: '/form-help', label: 'Form Help' },
        ]
    },
    company: {
        title: 'Company',
        titleHi: 'कंपनी',
        links: [
            { href: '/about', label: 'About Us' },
            { href: '/contact', label: 'Contact' },
            { href: '/privacy', label: 'Privacy Policy' },
            { href: '/terms', label: 'Terms of Service' },
        ]
    }
};

export default function Footer() {
    const { language } = useStore();

    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="container">
                    <div className="footer-grid">
                        {/* Brand Column */}
                        <div className="footer-brand">
                            <Link href="/" className="footer-logo">
                                <span className="logo-icon">🚀</span>
                                <span className="logo-name">CareerSarthi<span className="logo-360">360</span></span>
                            </Link>
                            <p className="footer-desc">
                                {language === 'hi'
                                    ? 'एक प्लेटफॉर्म — सरकारी से प्राइवेट तक, हर नौकरी का साथी। AI-powered करियर गाइडेंस, एग्जाम अपडेट्स, और जॉब अलर्ट्स।'
                                    : 'One Platform — Govt to Private, your complete career partner. AI-powered guidance, exam updates, and job alerts.'
                                }
                            </p>
                            <div className="footer-socials">
                                <a href="#" className="social-link" aria-label="Facebook"><Facebook size={18} /></a>
                                <a href="#" className="social-link" aria-label="Twitter"><Twitter size={18} /></a>
                                <a href="#" className="social-link" aria-label="Instagram"><Instagram size={18} /></a>
                                <a href="#" className="social-link" aria-label="YouTube"><Youtube size={18} /></a>
                                <a href="#" className="social-link" aria-label="Telegram"><Send size={18} /></a>
                            </div>
                        </div>

                        {/* Link Columns */}
                        {Object.values(FOOTER_LINKS).map((section) => (
                            <div key={section.title} className="footer-col">
                                <h4 className="footer-col-title">
                                    {language === 'hi' ? section.titleHi : section.title}
                                </h4>
                                <ul className="footer-links">
                                    {section.links.map((link) => (
                                        <li key={link.href}>
                                            <Link href={link.href} className="footer-link">{link.label}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="footer-bottom">
                <div className="container flex-between">
                    <p className="footer-copyright">
                        © {new Date().getFullYear()} CareerSarthi360. Made with <Heart size={12} fill="#D32F2F" color="#D32F2F" /> in India
                    </p>
                    <div className="footer-contact">
                        <a href="mailto:support@careersarthi360.com"><Mail size={14} /> support@careersarthi360.com</a>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .footer {
          background: var(--primary-dark);
          color: rgba(255,255,255,0.85);
          margin-top: 60px;
        }
        .footer-main { padding: 50px 0 30px; }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr 1fr;
          gap: 40px;
        }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          margin-bottom: 16px;
        }
        .logo-icon { font-size: 1.6rem; }
        .logo-name {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 1.3rem;
          color: white;
        }
        .logo-360 { color: var(--secondary); }
        .footer-desc {
          font-size: 0.85rem;
          line-height: 1.6;
          opacity: 0.8;
          margin-bottom: 20px;
        }
        .footer-socials {
          display: flex;
          gap: 10px;
        }
        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          color: white;
          transition: all 0.2s;
        }
        .social-link:hover {
          background: var(--secondary);
          transform: translateY(-2px);
        }
        .footer-col-title {
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 700;
          color: white;
          margin-bottom: 16px;
        }
        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .footer-link {
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          font-size: 0.85rem;
          transition: color 0.2s;
        }
        .footer-link:hover {
          color: var(--secondary);
        }
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding: 16px 0;
        }
        .footer-copyright {
          font-size: 0.8rem;
          opacity: 0.7;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .footer-contact a {
          display: flex;
          align-items: center;
          gap: 6px;
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          font-size: 0.8rem;
        }
        .footer-contact a:hover { color: var(--secondary); }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
          .footer-brand {
            grid-column: span 2;
          }
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .footer-brand {
            grid-column: span 1;
          }
          .footer-bottom .container {
            flex-direction: column;
            gap: 8px;
            text-align: center;
          }
        }
      `}</style>
        </footer>
    );
}
