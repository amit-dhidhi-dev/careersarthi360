'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    Plus, Search, Edit3, Trash2, ExternalLink,
    Filter, Download, MoreVertical, Building2
} from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function AdminGovtJobsPage() {
    const [search, setSearch] = useState('');
    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ['admin-govt-jobs'],
        queryFn: async () => {
            const res = await fetch('/api/admin/govt-jobs');
            return res.json();
        }
    });

    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            if (!confirm('Are you sure you want to delete this vacancy?')) return;
            const res = await fetch(`/api/admin/govt-jobs?id=${id}`, { method: 'DELETE' });
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-govt-jobs'] });
        }
    });

    const filtered = data?.vacancies?.filter(v =>
        v.title.toLowerCase().includes(search.toLowerCase()) ||
        v.department?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <header style={{ marginBottom: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: 4 }}>Govt Vacancies</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Manage all active and upcoming government job notifications.</p>
                </div>
                <Link href="/admin/govt-jobs/new" className="btn btn-primary">
                    <Plus size={18} /> Add New Vacancy
                </Link>
            </header>

            <div className="card"><div className="card-body" style={{ padding: 24 }}>
                {/* Toolbar */}
                <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
                    <div style={{ flex: 1, position: 'relative' }}>
                        <Search size={18} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                        <input className="input" style={{ paddingLeft: 40 }} placeholder="Search by title or department..." value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Filter size={16} /> Filter
                    </button>
                    <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Download size={16} /> Export
                    </button>
                </div>

                {/* Table */}
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border-light)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                <th style={{ padding: '12px 16px' }}>Vacancy Details</th>
                                <th style={{ padding: '12px 16px' }}>Exam</th>
                                <th style={{ padding: '12px 16px' }}>Status</th>
                                <th style={{ padding: '12px 16px' }}>Last Date</th>
                                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr><td colSpan="5" style={{ textAlign: 'center', padding: 40 }}>Loading vacancies...</td></tr>
                            ) : filtered?.length === 0 ? (
                                <tr><td colSpan="5" style={{ textAlign: 'center', padding: 40 }}>No vacancies found.</td></tr>
                            ) : filtered?.map((item) => (
                                <tr key={item.id} style={{ borderBottom: '1px solid var(--border-light)', transition: '0.2s' }}>
                                    <td style={{ padding: '16px' }}>
                                        <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: 2 }}>{item.title}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.department || item.ministry}</div>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        <span style={{ fontSize: '0.85rem', background: 'var(--bg-secondary)', padding: '2px 8px', borderRadius: 4 }}>
                                            {item.exam?.shortName || item.exam?.name || 'N/A'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        <span className={`badge ${item.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        <div style={{ fontSize: '0.85rem' }}>{formatDate(item.applyEndDate)}</div>
                                    </td>
                                    <td style={{ padding: '16px', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                                            <button className="btn btn-sm btn-outline" style={{ padding: 8 }} title="Edit"><Edit3 size={14} /></button>
                                            <button className="btn btn-sm btn-outline" style={{ padding: 8, color: 'var(--danger)' }} onClick={() => deleteMutation.mutate(item.id)} title="Delete"><Trash2 size={14} /></button>
                                            <button className="btn btn-sm btn-outline" style={{ padding: 8 }}><MoreVertical size={14} /></button>
                                        </div>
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
