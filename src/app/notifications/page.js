'use client';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { Bell, Settings, Clock, ChevronRight, Building2, Briefcase, GraduationCap, Calendar } from 'lucide-react';

const MOCK_NOTIFICATIONS_LIST = [
    { id: 1, title: 'SSC CGL 2025 — Admit Card Released!', titleHi: 'SSC CGL 2025 — एडमिट कार्ड जारी!', type: 'alert', time: '2 hours ago', timeHi: '2 घंटे पहले', read: false, icon: '🎫' },
    { id: 2, title: 'IBPS PO 2025 — Result Declared', titleHi: 'IBPS PO 2025 — रिज़ल्ट घोषित', type: 'result', time: '1 day ago', timeHi: '1 दिन पहले', read: false, icon: '📊' },
    { id: 3, title: 'RRB NTPC 2025 — Form Date Extended', titleHi: 'RRB NTPC 2025 — फॉर्म तिथि बढ़ी', type: 'info', time: '2 days ago', timeHi: '2 दिन पहले', read: true, icon: '📅' },
    { id: 4, title: 'New: SBI Clerk 5000+ vacancies', titleHi: 'नया: SBI Clerk 5000+ वैकेंसी', type: 'new', time: '3 days ago', timeHi: '3 दिन पहले', read: true, icon: '🏦' },
    { id: 5, title: 'UP Police Constable — Exam Date Announced', titleHi: 'UP Police Constable — परीक्षा तिथि घोषित', type: 'alert', time: '5 days ago', timeHi: '5 दिन पहले', read: true, icon: '👮' },
];

export default function NotificationsPage() {
    const { language } = useStore();

    return (
        <div style={{ paddingBottom: 80 }}>
            <div style={{ background: 'linear-gradient(135deg, var(--primary-dark), var(--primary))', padding: '30px 0', color: 'white' }}>
                <div className="container">
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'white' }}>
                        🔔 {language === 'hi' ? 'सूचनाएं (Notifications)' : 'Notifications'}
                    </h1>
                </div>
            </div>

            <div className="container" style={{ paddingTop: 20, maxWidth: 700 }}>
                {MOCK_NOTIFICATIONS_LIST.map(n => (
                    <div key={n.id} className="card" style={{ marginBottom: 10, borderLeft: n.read ? '3px solid var(--border-light)' : '3px solid var(--primary)', background: n.read ? 'var(--bg-white)' : 'rgba(26,35,126,0.02)' }}>
                        <div className="card-body" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                            <span style={{ fontSize: '1.5rem' }}>{n.icon}</span>
                            <div style={{ flex: 1 }}>
                                <p style={{ fontWeight: n.read ? 400 : 600, fontSize: '0.95rem' }}>{language === 'hi' ? n.titleHi : n.title}</p>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}><Clock size={11} /> {language === 'hi' ? n.timeHi : n.time}</span>
                            </div>
                            {!n.read && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)' }} />}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
