'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { Bookmark, MapPin, Briefcase, Calendar, Trash2, ArrowRight, Share2, Search } from 'lucide-react';
import { formatSalaryRange, timeAgo } from '@/lib/utils';

const MOCK_SAVED = [
    {
        id: 1,
        type: 'govt',
        title: 'SSC CGL 2025 — Assistant Audit Officer',
        department: 'Staff Selection Commission',
        salary: '₹47,600 - ₹1,51,100',
        deadline: '2025-10-25',
        savedAt: '2025-08-15',
        slug: 'ssc-cgl-2025'
    },
    {
        id: 2,
        type: 'private',
        title: 'Senior Software Engineer',
        company: 'Google India',
        location: 'Bangalore, KA',
        salary: '₹1,50,000 - ₹2,50,000',
        workMode: 'Hybrid',
        savedAt: '2025-08-18',
        slug: 'senior-software-engineer-google'
    }
];

export default function SavedJobsPage() {
    const { language } = useStore();
    const [items, setItems] = useState(MOCK_SAVED);

    const removeSaved = (id) => {
        setItems(items.filter(i => i.id !== id));
    };

    return (
        <div className="container" style={{ padding: '40px 20px 100px' }}>
            <div className="flex-between" style={{ marginBottom: 30 }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', marginBottom: 8 }}>{language === 'hi' ? 'सेव की गई नौकरियां' : 'Saved Jobs & Exams'}</h1>
                    <p style={{ color: 'var(--text-muted)' }}>{language === 'hi' ? 'जिन नौकरियों को आपने बाद में देखने के लिए सेव किया है' : 'Jobs and exams you have bookmarked to check later'}</p>
                </div>
                <div style={{ position: 'relative' }}>
                    <Search size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                    <input className="input" style={{ width: 240, paddingLeft: 40 }} placeholder={language === 'hi' ? 'खोजें...' : 'Search...'} />
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: 20 }}>
                {items.length > 0 ? (
                    items.map(job => (
                        <div key={job.id} className="card saved-card">
                            <div className="card-body">
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                                    <span className={`badge ${job.type === 'govt' ? 'badge-govt' : 'badge-private'}`}>
                                        {job.type === 'govt' ? (language === 'hi' ? 'सरकारी' : 'Govt') : (language === 'hi' ? 'प्राइवेट' : 'Private')}
                                    </span>
                                    <div style={{ display: 'flex', gap: 4 }}>
                                        <button className="btn-icon-sm" onClick={() => removeSaved(job.id)} title="Remove"><Trash2 size={16} color="#D32F2F" /></button>
                                        <button className="btn-icon-sm" title="Share"><Share2 size={16} /></button>
                                    </div>
                                </div>

                                <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }}>{job.title}</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 12 }}>{job.department || job.company}</p>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                                        <Briefcase size={14} /> {job.salary}
                                    </div>
                                    {job.deadline && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: '#D32F2F', fontWeight: 600 }}>
                                            <Calendar size={14} /> Last Date: {new Date(job.deadline).toLocaleDateString()}
                                        </div>
                                    )}
                                    {job.location && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                                            <MapPin size={14} /> {job.location} • {job.workMode}
                                        </div>
                                    )}
                                </div>

                                <div className="flex-between" style={{ borderTop: '1px solid var(--border-light)', paddingTop: 16 }}>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Saved {timeAgo(job.savedAt)}</span>
                                    <Link href={job.type === 'govt' ? `/govt-jobs/${job.slug}` : `/private-jobs/${job.slug}`} className="btn btn-primary btn-sm">
                                        {language === 'hi' ? 'विवरण देखें' : 'View Details'} <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="card" style={{ gridColumn: '1 / -1', padding: 80, textAlign: 'center' }}>
                        <Bookmark size={48} color="var(--border)" style={{ marginBottom: 16, margin: '0 auto' }} />
                        <h3>{language === 'hi' ? 'कोई सेव जॉब नहीं है' : 'No saved jobs'}</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>{language === 'hi' ? 'आपने अभी तक कोई जॉब बुकमार्क नहीं की है।' : 'You haven\'t bookmarked any jobs yet.'}</p>
                        <Link href="/" className="btn btn-primary">{language === 'hi' ? 'खोज शुरू करें' : 'Start Exploring'}</Link>
                    </div>
                )}
            </div>

            <style jsx>{`
        .saved-card {
          transition: 0.3s;
        }
        .saved-card:hover {
          box-shadow: var(--shadow-lg);
        }
        .btn-icon-sm {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid var(--border-light);
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .btn-icon-sm:hover {
          background: var(--bg-primary);
        }
      `}</style>
        </div>
    );
}
