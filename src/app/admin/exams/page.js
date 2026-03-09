'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Search, Edit3, Trash2, BookOpen, GraduationCap } from 'lucide-react';

export default function AdminExamsHubPage() {
    const [search, setSearch] = useState('');
    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ['admin-exams'],
        queryFn: async () => {
            const res = await fetch('/api/admin/exams');
            return res.json();
        }
    });

    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            if (!confirm('Are you sure you want to delete this exam? All related vacancies might fail.')) return;
            const res = await fetch(`/api/admin/exams?id=${id}`, { method: 'DELETE' });
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-exams'] });
        }
    });

    const filtered = data?.exams?.filter(e =>
        e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.shortName?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <header style={{ marginBottom: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: 4 }}>Exams Hub</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Comprehensive database of Indian government examinations.</p>
                </div>
                <Link href="/admin/exams/new" className="btn btn-primary">
                    <Plus size={18} /> Add New Exam
                </Link>
            </header>

            <div className="card"><div className="card-body" style={{ padding: 24 }}>
                <div style={{ marginBottom: 24, position: 'relative' }}>
                    <Search size={18} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                    <input className="input" style={{ paddingLeft: 40 }} placeholder="Search exam name or conducting body..." value={search} onChange={e => setSearch(e.target.value)} />
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border-light)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                <th style={{ padding: '12px 16px' }}>Exam & Body</th>
                                <th style={{ padding: '12px 16px' }}>Category</th>
                                <th style={{ padding: '12px 16px' }}>Age Limit</th>
                                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr><td colSpan="4" style={{ textAlign: 'center', padding: 40 }}>Loading exams...</td></tr>
                            ) : filtered?.length === 0 ? (
                                <tr><td colSpan="4" style={{ textAlign: 'center', padding: 40 }}>No exams found.</td></tr>
                            ) : filtered?.map((exam) => (
                                <tr key={exam.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                                    <td style={{ padding: '16px' }}>
                                        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                                            <div style={{ width: 36, height: 36, borderRadius: '8px', background: 'var(--bg-secondary)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <GraduationCap size={18} />
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{exam.name} ({exam.shortName})</div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{exam.conductingBody}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{exam.category}</span>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        <div style={{ fontSize: '0.85rem' }}>{exam.minAge || '??'} - {exam.maxAge || '??'} Years</div>
                                    </td>
                                    <td style={{ padding: '16px', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                                            <Link href={`/admin/exams/${exam.id}`} className="btn btn-sm btn-outline"><Edit3 size={14} /></Link>
                                            <button className="btn btn-sm btn-outline" style={{ color: 'var(--danger)' }} onClick={() => deleteMutation.mutate(exam.id)}><Trash2 size={14} /></button>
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
