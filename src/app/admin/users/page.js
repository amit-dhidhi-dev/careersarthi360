'use client';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, User, Shield, Crown, Mail, Phone, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function AdminUsersPage() {
    const [search, setSearch] = useState('');

    const { data, isLoading } = useQuery({
        queryKey: ['admin-users'],
        queryFn: async () => {
            const res = await fetch('/api/user/dashboard'); // Reusing existing user API for now or building new one
            // In a real app, this would be /api/admin/users
            return res.json();
        }
    });

    // Mocking for demo since we only have one user usually
    const mockUsers = [
        { id: '1', name: 'Vivek Sharma', email: 'sharma.vivek@example.com', role: 'super_admin', isPremium: true, createdAt: new Date() },
        { id: '2', name: 'Anjali Singh', email: 'anjali.s@test.com', role: 'user', isPremium: false, createdAt: new Date() },
        { id: '3', name: 'Rahul Verma', email: 'rahul.v@demo.in', role: 'user', isPremium: true, createdAt: new Date() },
    ];

    const displayUsers = data?.user ? [data.user, ...mockUsers.slice(1)] : mockUsers;

    const filtered = displayUsers.filter(u =>
        u.name?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <header style={{ marginBottom: 30 }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: 4 }}>User Management</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Monitor registered candidates, roles, and premium subscriptions.</p>
            </header>

            <div className="card"><div className="card-body" style={{ padding: 24 }}>
                <div style={{ marginBottom: 24, position: 'relative' }}>
                    <Search size={18} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                    <input className="input" style={{ paddingLeft: 40 }} placeholder="Search users by name or email..." value={search} onChange={e => setSearch(e.target.value)} />
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border-light)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                <th style={{ padding: '12px 16px' }}>User</th>
                                <th style={{ padding: '12px 16px' }}>Role</th>
                                <th style={{ padding: '12px 16px' }}>Status</th>
                                <th style={{ padding: '12px 16px' }}>Joined</th>
                                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr><td colSpan="5" style={{ textAlign: 'center', padding: 40 }}>Loading users...</td></tr>
                            ) : filtered?.map((user) => (
                                <tr key={user.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                                    <td style={{ padding: '16px' }}>
                                        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                                            <div style={{
                                                width: 36,
                                                height: 36,
                                                borderRadius: '50%',
                                                background: user.isPremium ? 'linear-gradient(135deg, #FFD54F, #FFB300)' : 'var(--bg-secondary)',
                                                color: user.isPremium ? '#1A237E' : 'var(--text-muted)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontSize: '0.9rem',
                                                fontWeight: 800
                                            }}>
                                                {user.name?.charAt(0) || 'U'}
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{user.name}</div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                                    <Mail size={12} /> {user.email}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                            {user.role === 'super_admin' ? <Shield size={14} color="var(--primary)" /> : <User size={14} color="var(--text-muted)" />}
                                            <span style={{ fontSize: '0.85rem', textTransform: 'capitalize' }}>{user.role}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        {user.isPremium ? (
                                            <span className="badge" style={{ background: '#FFFDE7', color: '#F57F17', border: '1px solid #FFF59D' }}>
                                                <Crown size={12} style={{ marginRight: 4 }} /> PRO
                                            </span>
                                        ) : (
                                            <span className="badge">FREE</span>
                                        )}
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{formatDate(user.createdAt)}</div>
                                    </td>
                                    <td style={{ padding: '16px', textAlign: 'right' }}>
                                        <button className="btn btn-sm btn-outline">Manage</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div></div>
        </div>
    );
}
