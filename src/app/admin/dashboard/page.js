import prisma from "@/lib/prisma";
import {
    Users, Building2, Briefcase, GraduationCap,
    TrendingUp, TrendingDown, Clock, AlertCircle
} from 'lucide-react';
import Link from "next/link";

export default async function AdminDashboardPage() {
    // Fetch real stats
    const [userCount, govtCount, privateCount, examCount] = await Promise.all([
        prisma.user.count(),
        prisma.govtVacancy.count(),
        prisma.privateJob.count(),
        prisma.govtExam.count(),
    ]);

    const stats = [
        { label: 'Total Users', value: userCount, icon: Users, color: '#1A237E', trend: '+12%', up: true },
        { label: 'Govt Vacancies', value: govtCount, icon: Building2, color: '#2E7D32', trend: '+5', up: true },
        { label: 'Private Jobs', value: privateCount, icon: Briefcase, color: '#1565C0', trend: '+18', up: true },
        { label: 'Active Exams', value: examCount, icon: GraduationCap, color: '#FF6F00', trend: 'Stable', up: null },
    ];

    return (
        <div>
            <header style={{ marginBottom: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: 4 }}>Dashboard Overview</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Welcome back! Here's what's happening on CareerSarthi360 today.</p>
                </div>
                <button className="btn btn-primary">
                    Generate Report
                </button>
            </header>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 40 }}>
                {stats.map((stat, i) => (
                    <div key={i} className="card"><div className="card-body" style={{ padding: 24 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                            <div style={{ width: 44, height: 44, borderRadius: '12px', background: `${stat.color}10`, color: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <stat.icon size={22} />
                            </div>
                            {stat.trend && (
                                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: stat.up === true ? '#2E7D32' : stat.up === false ? '#D32F2F' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 2 }}>
                                    {stat.up === true && <TrendingUp size={12} />}
                                    {stat.up === false && <TrendingDown size={12} />}
                                    {stat.trend}
                                </div>
                            )}
                        </div>
                        <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 4, fontWeight: 500 }}>{stat.label}</h4>
                        <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{stat.value.toLocaleString()}</div>
                    </div></div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 24 }}>
                {/* Recent Activity */}
                <div className="card"><div className="card-body">
                    <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 20 }}>Recent Vacancy Postings</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        {[1, 2, 3, 4, 5].map((_, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 12, borderBottom: i < 4 ? '1px solid var(--border-light)' : 'none' }}>
                                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                                    <div style={{ width: 36, height: 36, borderRadius: '8px', background: '#F5F5F5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🏛️</div>
                                    <div>
                                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>SSC CGL 2024 Notification Out</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Posted 2 hours ago by Content Bot</div>
                                    </div>
                                </div>
                                <span className="badge badge-success">Live</span>
                            </div>
                        ))}
                    </div>
                </div></div>

                {/* System Alerts */}
                <div className="card" style={{ background: '#1A237E', color: 'white' }}><div className="card-body">
                    <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 20 }}>System Health</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        <div style={{ display: 'flex', gap: 12 }}>
                            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Clock size={20} />
                            </div>
                            <div>
                                <div style={{ fontWeight: 600 }}>Sync Status</div>
                                <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>Last successful DB sync: 5 mins ago</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: 12 }}>
                            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <AlertCircle size={20} color="#FFD54F" />
                            </div>
                            <div>
                                <div style={{ fontWeight: 600 }}>Action Required</div>
                                <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>4 User reports pending review</div>
                            </div>
                        </div>
                        <div style={{ marginTop: 20, padding: 20, background: 'rgba(255,255,255,0.05)', borderRadius: 12 }}>
                            <div style={{ fontSize: '0.8rem', marginBottom: 8, opacity: 0.6 }}>API Usage (Gemini)</div>
                            <div style={{ height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 10, overflow: 'hidden', marginBottom: 8 }}>
                                <div style={{ height: '100%', width: '35%', background: '#64B5F6' }} />
                            </div>
                            <div style={{ fontSize: '0.75rem', textAlign: 'right' }}>3.5K / 10K requests</div>
                        </div>
                    </div>
                </div></div>
            </div>
        </div>
    );
}
