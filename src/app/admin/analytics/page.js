'use client';
import { useQuery } from '@tanstack/react-query';
import {
    Users, TrendingUp, MousePointer2, Clock,
    BarChart, PieChart, Activity, Globe
} from 'lucide-react';

export default function AdminAnalyticsPage() {
    const { data: stats } = useQuery({
        queryKey: ['admin-stats'],
        queryFn: async () => {
            const res = await fetch('/api/admin/dashboard');
            return res.json();
        },
        // Mock data for the charts
    });

    const charts = [
        { label: 'User Growth (Last 30 Days)', value: '85%', icon: TrendingUp, color: '#4CAF50' },
        { label: 'Avg. Session Duration', value: '4m 32s', icon: Clock, color: '#2196F3' },
        { label: 'Click-Through Rate', value: '12.4%', icon: MousePointer2, color: '#FF9800' },
        { label: 'Active Sessions', value: '42', icon: Activity, color: '#E91E63' },
    ];

    return (
        <div>
            <header style={{ marginBottom: 40 }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: 4 }}>Platform Analytics</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Deep dive into user engagement and platform performance.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 40 }}>
                {charts.map((c, i) => (
                    <div key={i} className="card"><div className="card-body" style={{ padding: 24 }}>
                        <div style={{ color: c.color, marginBottom: 12 }}><c.icon size={24} /></div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 4 }}>{c.label}</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{c.value}</div>
                    </div></div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
                <div className="card"><div className="card-body">
                    <h3 style={{ marginBottom: 20 }}>Traffic Overview</h3>
                    <div style={{ height: 300, background: '#F9F9F9', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', border: '1px dashed var(--border)' }}>
                        <div style={{ textAlign: 'center' }}>
                            <BarChart size={48} style={{ opacity: 0.2, marginBottom: 12 }} />
                            <p>Real-time traffic graph integration requires Google Analytics or custom tracking service.</p>
                        </div>
                    </div>
                </div></div>

                <div className="card"><div className="card-body">
                    <h3 style={{ marginBottom: 20 }}>Geographic Reach</h3>
                    <div style={{ height: 300, background: '#F9F9F9', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', border: '1px dashed var(--border)' }}>
                        <div style={{ textAlign: 'center' }}>
                            <Globe size={48} style={{ opacity: 0.2, marginBottom: 12 }} />
                            <p>Map View</p>
                        </div>
                    </div>
                </div></div>
            </div>

            <div className="card" style={{ marginTop: 24 }}>
                <div className="card-body">
                    <h3>Top Performing Categories</h3>
                    <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {[
                            { name: 'SSC CGL', searches: 2450, growth: '+15%' },
                            { name: 'UPSC CSE', searches: 1820, growth: '+8%' },
                            { name: 'Banking Exams', searches: 1400, growth: '-2%' },
                            { name: 'Photo Resizer Tool', searches: 980, growth: '+40%' },
                        ].map((cat, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', background: '#F8F9FA', borderRadius: 8 }}>
                                <span style={{ fontWeight: 600 }}>{cat.name}</span>
                                <div style={{ display: 'flex', gap: 20, fontSize: '0.9rem' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>{cat.searches} views</span>
                                    <span style={{ color: cat.growth.startsWith('+') ? '#2E7D32' : '#D32F2F', fontWeight: 700 }}>{cat.growth}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
