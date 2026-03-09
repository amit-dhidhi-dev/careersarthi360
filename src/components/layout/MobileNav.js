'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/lib/store';
import { Home, Briefcase, BookOpen, MessageCircle, User } from 'lucide-react';

const TABS = [
    { href: '/', label: 'Home', labelHi: 'होम', icon: Home },
    { href: '/govt-jobs', label: 'Jobs', labelHi: 'नौकरी', icon: Briefcase },
    { href: '/preparation', label: 'Prepare', labelHi: 'तैयारी', icon: BookOpen },
    { href: '/chatbot', label: 'Saarthi', labelHi: 'सारथी', icon: MessageCircle },
    { href: '/dashboard', label: 'Profile', labelHi: 'प्रोफाइल', icon: User },
];

export default function MobileNav() {
    const pathname = usePathname();
    const { language } = useStore();

    const isActive = (href) => {
        if (href === '/') return pathname === '/';
        return pathname.startsWith(href);
    };

    return (
        <nav className="mobile-bottom-nav">
            {TABS.map((tab) => (
                <Link
                    key={tab.href}
                    href={tab.href}
                    className={`mobile-nav-tab ${isActive(tab.href) ? 'active' : ''}`}
                >
                    <tab.icon size={20} />
                    <span>{language === 'hi' ? tab.labelHi : tab.label}</span>
                </Link>
            ))}

            <style jsx>{`
        .mobile-bottom-nav {
          display: none;
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: var(--bg-white);
          border-top: 1px solid var(--border-light);
          padding: 6px 0;
          padding-bottom: calc(6px + env(safe-area-inset-bottom, 0px));
          z-index: 100;
          justify-content: space-around;
          box-shadow: 0 -2px 10px rgba(0,0,0,0.06);
        }
        .mobile-nav-tab {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          padding: 6px 12px;
          text-decoration: none;
          color: var(--text-muted);
          font-size: 0.65rem;
          font-weight: 500;
          transition: color 0.2s;
          border-radius: 8px;
        }
        .mobile-nav-tab.active {
          color: var(--primary);
        }
        .mobile-nav-tab.active::before {
          content: '';
          position: absolute;
          top: 0;
          width: 24px;
          height: 3px;
          background: var(--primary);
          border-radius: 0 0 3px 3px;
        }
        @media (max-width: 768px) {
          .mobile-bottom-nav {
            display: flex;
          }
        }
      `}</style>
        </nav>
    );
}
