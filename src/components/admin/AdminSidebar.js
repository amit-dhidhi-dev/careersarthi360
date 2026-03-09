'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard, Building2, Briefcase, GraduationCap,
    Users, Settings, LogOut, ChevronLeft, Bell, BarChart3
} from 'lucide-react';

const MENU_ITEMS = [
    { id: 'dashboard', href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'govt-jobs', href: '/admin/govt-jobs', label: 'Govt Vacancies', icon: Building2 },
    { id: 'private-jobs', href: '/admin/private-jobs', label: 'Private Jobs', icon: Briefcase },
    { id: 'exams', href: '/admin/exams', label: 'Exams Hub', icon: GraduationCap },
    { id: 'users', href: '/admin/users', label: 'User Management', icon: Users },
    { id: 'analytics', href: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminSidebar({ user }) {
    const pathname = usePathname();

    return (
        <aside style={{ width: 280, background: '#1A237E', color: 'white', display: 'flex', flexDirection: 'column', transition: '0.3s' }}>
            {/* Header */}
            <div style={{ padding: '30px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <Link href="/" style={{ textDecoration: 'none', color: 'white', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: '1.5rem' }}>🚀</span>
                    <div>
                        <div style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.5px' }}>Admin<span style={{ color: '#FFB300' }}>Panel</span></div>
                        <div style={{ fontSize: '0.65rem', opacity: 0.6, textTransform: 'uppercase' }}>CareerSarthi360</div>
                    </div>
                </Link>
            </div>

            {/* Nav */}
            <nav style={{ flex: 1, padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
                {MENU_ITEMS.map((item) => {
                    const active = pathname === item.href;
                    return (
                        <Link key={item.id} href={item.href} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            padding: '12px 16px',
                            borderRadius: '8px',
                            textDecoration: 'none',
                            color: active ? 'white' : 'rgba(255,255,255,0.7)',
                            background: active ? 'rgba(255,255,255,0.1)' : 'transparent',
                            fontWeight: active ? 600 : 400,
                            transition: '0.2s'
                        }}>
                            <item.icon size={20} />
                            <span>{item.label}</span>
                        </Link>
                    )
                })}
            </nav>

            {/* Footer */}
            <div style={{ padding: '20px 16px', background: 'rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#FFB300', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#1A237E' }}>
                        {user?.name?.charAt(0) || 'A'}
                    </div>
                    <div style={{ overflow: 'hidden' }}>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name || 'Admin User'}</div>
                        <div style={{ fontSize: '0.7rem', opacity: 0.6 }}>Super Admin</div>
                    </div>
                </div>
                <button className="btn btn-sm" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <LogOut size={14} style={{ marginRight: 6 }} /> Sign Out
                </button>
            </div>
        </aside>
    );
}
