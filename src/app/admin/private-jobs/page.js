'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Search, Edit3, Trash2, MapPin, Briefcase } from 'lucide-react';

export default function AdminPrivateJobsPage() {
    const [search, setSearch] = useState('');
    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ['admin-private-jobs'],
        queryFn: async () => {
            const res = await fetch('/api/admin/private-jobs');
            return res.json();
        }
    });

    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            if (!confirm('Are you sure you want to delete this job?')) return;
            const res = await fetch(`/api/admin/private-jobs?id=${id}`, { method: 'DELETE' });
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-private-jobs'] });
        }
    });

    const filtered = data?.jobs?.filter(j =>
        j.title.toLowerCase().includes(search.toLowerCase()) ||
        j.companyName.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <header style={{ marginBottom: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: 4 }}>Private Sector Jobs</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Manage jobs from MNCs, startups, and verified recruiters.</p>
                </div>
                <Link href="/admin/private-jobs/new" className="btn btn-primary">
                    <Plus size={18} /> Post New Job
                </Link>
            </header>

            <div className="card"><div className="card-body" style={{ padding: 24 }}>
                <div style={{ marginBottom: 24, position: 'relative' }}>
                    <Search size={18} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                    <input className="input" style={{ paddingLeft: 40 }} placeholder="Search job title or company..." value={search} onChange={e => setSearch(e.target.value)} />
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border-light)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                <th style={{ padding: '12px 16px' }}>Job & Company</th>
                                <th style={{ padding: '12px 16px' }}>Location</th>
                                <th style={{ padding: '12px 16px' }}>Status</th>
                                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr><td colSpan="4" style={{ textAlign: 'center', padding: 40 }}>Loading jobs...</td></tr>
                            ) : filtered?.length === 0 ? (
                                <tr><td colSpan="4" style={{ textAlign: 'center', padding: 40 }}>No jobs found.</td></tr>
                            ) : filtered?.map((job) => (
                                <tr key={job.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                                    <td style={{ padding: '16px' }}>
                                        <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{job.title}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{job.companyName}</div>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        <div style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <MapPin size={12} color="var(--text-muted)" /> {job.city}, {job.state}
                                        </div>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        <span className={`badge ${job.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                                            {job.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '16px', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                                            <Link href={`/admin/private-jobs/${job.id}`} className="btn btn-sm btn-outline"><Edit3 size={14} /></Link>
                                            <button className="btn btn-sm btn-outline" style={{ color: 'var(--danger)' }} onClick={() => deleteMutation.mutate(job.id)}><Trash2 size={14} /></button>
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
