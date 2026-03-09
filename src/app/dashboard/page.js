'use client';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';
import { useStore } from '@/lib/store';
import { User, BookOpen, Bell, Bookmark, FileText, Settings, LogOut, ChevronRight, TrendingUp, Clock, AlertCircle } from 'lucide-react';

const fetchDashboard = async () => {
    const res = await fetch('/api/user/dashboard');
    if (!res.ok) throw new Error('Failed to fetch dashboard');
    return res.json();
};

export default function DashboardPage() {
    const { language } = useStore();
    const { data: session } = useSession();

    const { data, isLoading, isError } = useQuery({
        queryKey: ['user-dashboard'],
        queryFn: fetchDashboard,
        enabled: !!session,
    });

    if (isLoading) return <div className="flex-center" style={{ height: '80vh' }}><div className="spinner-lg" /></div>;
    if (isError) return <div className="flex-center" style={{ height: '80vh', flexDirection: 'column', gap: 16 }}><AlertCircle size={48} color="red" /><h3>Failed to load dashboard</h3><button className="btn btn-primary" onClick={() => window.location.reload()}>Retry</button></div>;

    const profile = data?.profile || {};
    const applications = data?.recentApplications || [];
    const savedJobs = data?.savedJobs || [];
    const notifications = [
        { text: 'SSC CGL 2025 की admit card जारी हुई!', time: '2 घंटे पहले', type: 'alert' },
        { text: 'RRB NTPC 2025 form fill date extended to Nov 30', time: '1 दिन पहले', type: 'info' },
    ];

    return (
        <div style={{ paddingBottom: 80 }}>
            <div style={{ background: 'linear-gradient(135deg, var(--primary-dark), var(--primary))', padding: '30px 0', color: 'white' }}>
                <div className="container">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <User size={28} />
                        </div>
                        <div>
                            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'white', margin: 0 }}>
                                {language === 'hi' ? `नमस्ते, ${profile.name || 'User'}! 🙏` : `Hello, ${profile.name || 'User'}! 🙏`}
                            </h1>
                            <p style={{ opacity: 0.8, fontSize: '0.85rem' }}>{profile.email}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container" style={{ paddingTop: 30 }}>
                {/* Quick Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 30 }}>
                    {[
                        { icon: <FileText size={22} />, label: language === 'hi' ? 'आवेदन किये' : 'Applications', value: applications.length, color: 'var(--primary)' },
                        { icon: <Bookmark size={22} />, label: language === 'hi' ? 'सेव किये' : 'Saved', value: savedJobs.length, color: 'var(--secondary)' },
                        { icon: <Bell size={22} />, label: language === 'hi' ? 'अलर्ट्स' : 'Alerts', value: notifications.length, color: '#D32F2F' },
                        { icon: <TrendingUp size={22} />, label: language === 'hi' ? 'मैच स्कोर' : 'Match Score', value: `${profile.completionPercentage || 0}%`, color: 'var(--success)' },
                    ].map((s, i) => (
                        <div key={i} className="card"><div className="card-body" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                            <div style={{ color: s.color }}>{s.icon}</div>
                            <div>
                                <strong style={{ fontSize: '1.3rem', display: 'block' }}>{s.value}</strong>
                                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{s.label}</span>
                            </div>
                        </div></div>
                    ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        {/* Interested Exams */}
                        <div className="card"><div className="card-body">
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 14 }}>📚 {language === 'hi' ? 'आपकी परीक्षाएं' : 'Your Exams'}</h3>
                            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                {profile.examsInterested?.map(e => (
                                    <span key={e} className="badge badge-govt">{e}</span>
                                )) || (language === 'hi' ? 'कोई परीक्षा नहीं चुनी' : 'No exams selected')}
                                <Link href="/exams" className="badge" style={{ background: 'var(--bg-primary)', color: 'var(--primary)', textDecoration: 'none' }}>+ Add More</Link>
                            </div>
                        </div></div>

                        {/* Applications Tracker */}
                        <div className="card"><div className="card-body">
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 14 }}>📋 {language === 'hi' ? 'आवेदन ट्रैकर' : 'Application Tracker'}</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                {applications.length > 0 ? applications.map((app, i) => (
                                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)' }}>
                                        <div>
                                            <strong style={{ fontSize: '0.9rem' }}>{app.vacancy?.title || 'Application'}</strong>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>Applied: {new Date(app.createdAt).toLocaleDateString()}</div>
                                        </div>
                                        <span style={{ fontSize: '0.82rem', fontWeight: 600 }} className={`badge badge-${app.status}`}>{app.status}</span>
                                    </div>
                                )) : <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{language === 'hi' ? 'कोई आवेदन नहीं' : 'No applications yet'}</p>}
                            </div>
                        </div></div>

                        {/* Quick Access */}
                        <div className="card"><div className="card-body">
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 14 }}>⚡ {language === 'hi' ? 'त्वरित एक्सेस' : 'Quick Access'}</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                                {[
                                    { href: '/career-guide', icon: '🤖', label: language === 'hi' ? 'AI करियर गाइड' : 'AI Career Guide' },
                                    { href: '/chatbot', icon: '💬', label: language === 'hi' ? 'सारथी से बात करें' : 'Chat with Saarthi' },
                                    { href: '/preparation', icon: '📚', label: language === 'hi' ? 'तैयारी करें' : 'Prepare Now' },
                                    { href: '/form-help', icon: '📝', label: language === 'hi' ? 'फॉर्म सहायता' : 'Form Help' },
                                ].map(link => (
                                    <Link key={link.href} href={link.href} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', textDecoration: 'none', color: 'inherit', fontWeight: 500, fontSize: '0.9rem' }}>
                                        <span style={{ fontSize: '1.3rem' }}>{link.icon}</span> {link.label}
                                    </Link>
                                ))}
                            </div>
                        </div></div>
                    </div>

                    {/* Sidebar */}
                    <aside>
                        <div className="card" style={{ marginBottom: 20 }}><div className="card-body">
                            <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                                <Bell size={18} /> {language === 'hi' ? 'अलर्ट्स' : 'Alerts'}
                            </h4>
                            {notifications.map((n, i) => (
                                <div key={i} style={{ padding: '10px 0', borderBottom: i < notifications.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                                    <p style={{ fontSize: '0.85rem', marginBottom: 2 }}>{n.text}</p>
                                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}><Clock size={11} /> {n.time}</span>
                                </div>
                            ))}
                        </div></div>

                        <div className="card"><div className="card-body">
                            <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>👤 {language === 'hi' ? 'प्रोफाइल' : 'Profile'}</h4>
                            {[
                                [language === 'hi' ? 'नाम' : 'Name', profile.name],
                                [language === 'hi' ? 'शिक्षा' : 'Education', profile.education || (language === 'hi' ? 'अपडेट करें' : 'Update')],
                                [language === 'hi' ? 'राज्य' : 'State', profile.state || (language === 'hi' ? 'अपडेट करें' : 'Update')],
                                [language === 'hi' ? 'ईमेल' : 'Email', profile.email],
                            ].map(([l, v]) => (
                                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', fontSize: '0.85rem' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>{l}</span>
                                    <strong>{v}</strong>
                                </div>
                            ))}
                            <Link href="/profile" className="btn btn-outline" style={{ width: '100%', marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, textDecoration: 'none' }}>
                                <Settings size={14} /> {language === 'hi' ? 'प्रोफाइल देखें' : 'View Profile'}
                            </Link>
                        </div></div>
                    </aside>
                </div>
            </div>

            <style jsx>{`
                @media (max-width: 1024px) {
                    div[style*="repeat(4, 1fr)"] { grid-template-columns: repeat(2, 1fr) !important; }
                }
                @media (max-width: 768px) {
                    div[style*="1fr 340px"] { grid-template-columns: 1fr !important; }
                    div[style*="repeat(4, 1fr)"] { grid-template-columns: 1fr 1fr !important; }
                }
            `}</style>
        </div>
    );
}
