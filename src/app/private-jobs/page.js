'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import {
    Search, SlidersHorizontal, X, MapPin,
    Briefcase, Building2, Bookmark, Share2
} from 'lucide-react';
import { useDebounce } from '@/hooks/useDebounce';
import { useStore } from '@/lib/store';
import { formatSalaryRange, getExperienceLabel, truncate } from '@/lib/utils';

const fetchPrivateJobs = async ({ queryKey }) => {
    const [_key, { search, industry, workMode, city }] = queryKey;
    const params = new URLSearchParams({ search, industry, workMode, city: city || '' });
    const res = await fetch(`/api/jobs/private?${params.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
};

export default function PrivateJobsPage() {
    const { language } = useStore();
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({ industry: '', workMode: '', city: '', sortBy: 'latest' });
    const [searchQuery, setSearchQuery] = useState('');
    const debouncedSearch = useDebounce(searchQuery, 500);

    const { data, isLoading, isError } = useQuery({
        queryKey: ['private-jobs', { search: debouncedSearch, industry: filters.industry, workMode: filters.workMode, city: filters.city }],
        queryFn: fetchPrivateJobs,
    });

    const jobs = data?.jobs || [];
    const totalCount = data?.pagination?.total || 0;

    return (
        <div className="listing-page">
            <div className="page-header" style={{ background: 'linear-gradient(135deg, #0D47A1, #1565C0, #42A5F5)' }}>
                <div className="container">
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'white', marginBottom: 6 }}>
                        {language === 'hi' ? '💼 प्राइवेट जॉब्स — टॉप कंपनियों से' : '💼 Private Jobs — From Top Companies'}
                    </h1>
                    <p style={{ opacity: 0.9, fontSize: '0.95rem', color: 'white' }}>
                        {language === 'hi' ? `${totalCount} जॉब्स मिलीं` : `${totalCount} jobs found`}
                    </p>
                </div>
            </div>

            <div className="container" style={{ padding: '30px 0 60px' }}>
                <button className="filter-toggle-btn" onClick={() => setShowFilters(!showFilters)}>
                    <SlidersHorizontal size={18} /> {language === 'hi' ? 'फ़िल्टर' : 'Filters'}
                </button>

                <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 24 }}>
                    {/* Filters */}
                    <aside className={`pj-sidebar ${showFilters ? 'open' : ''}`}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                            <h3 style={{ fontFamily: 'var(--font-display)' }}>{language === 'hi' ? 'फ़िल्टर' : 'Filters'}</h3>
                            <button className="close-btn" onClick={() => setShowFilters(false)}><X size={20} /></button>
                        </div>
                        <div className="fg"><label>Search</label>
                            <input className="input" placeholder={language === 'hi' ? 'जॉब/कंपनी खोजें...' : 'Search job/company...'} value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                        </div>
                        <div className="fg"><label>Industry</label>
                            <select className="input" value={filters.industry} onChange={e => setFilters(f => ({ ...f, industry: e.target.value }))}>
                                <option value="">All Industries</option>
                                {['IT', 'Finance', 'Healthcare', 'Manufacturing', 'Media'].map(i => <option key={i} value={i}>{i}</option>)}
                            </select>
                        </div>
                        <div className="fg"><label>Work Mode</label>
                            <select className="input" value={filters.workMode} onChange={e => setFilters(f => ({ ...f, workMode: e.target.value }))}>
                                <option value="">All</option>
                                <option value="remote">🏠 Remote</option>
                                <option value="hybrid">🔄 Hybrid</option>
                                <option value="onsite">🏢 Onsite</option>
                            </select>
                        </div>
                    </aside>

                    {/* Results */}
                    <div style={{ flex: 1 }}>
                        {isLoading ? (
                            <div className="flex-center" style={{ padding: 100 }}><div className="spinner-lg" /></div>
                        ) : isError ? (
                            <div className="no-results">
                                <Building2 size={48} color="#D32F2F" />
                                <h3>{language === 'hi' ? 'डेटा लोड करने में समस्या' : 'Failed to load data'}</h3>
                                <button className="btn btn-primary" onClick={() => window.location.reload()}>Retry</button>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                {jobs.map(job => (
                                    <Link href={`/private-jobs/${job.slug}`} key={job.id} className="card" style={{ textDecoration: 'none', color: 'inherit', borderLeft: '4px solid var(--private-blue)' }}>
                                        <div className="card-body">
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                                                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                                                    <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, var(--primary), var(--private-blue))', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1.3rem', flexShrink: 0 }}>
                                                        {job.companyName.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, marginBottom: 2 }}>{job.title}</h3>
                                                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{job.companyName} • {job.companySize?.toUpperCase()}</p>
                                                    </div>
                                                </div>
                                                <div style={{ display: 'flex', gap: 4 }}>
                                                    <button className="btn btn-ghost btn-icon"><Bookmark size={16} /></button>
                                                    <button className="btn btn-ghost btn-icon"><Share2 size={16} /></button>
                                                </div>
                                            </div>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 10 }}>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.82rem', color: 'var(--text-secondary)' }}><MapPin size={14} /> {job.city}, {job.state}</span>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.82rem', color: 'var(--text-secondary)' }}><Briefcase size={14} /> {getExperienceLabel(job.experienceMin, job.experienceMax)}</span>
                                                <span className={`badge ${job.workMode === 'remote' ? 'badge-active' : 'badge-private'}`}>{job.workMode === 'remote' ? '🏠 Remote' : job.workMode === 'hybrid' ? '🔄 Hybrid' : '🏢 Onsite'}</span>
                                                {job.isFresherJob && <span className="badge badge-upcoming">🎓 Freshers Welcome</span>}
                                            </div>
                                            <p style={{ fontWeight: 700, color: 'var(--private-blue)', fontSize: '0.95rem', marginBottom: 10 }}>{formatSalaryRange(job.salaryMin, job.salaryMax)} /month</p>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                                                {job.skillsRequired.slice(0, 5).map(s => (
                                                    <span key={s} style={{ padding: '3px 10px', borderRadius: 99, fontSize: '0.72rem', background: 'rgba(21,101,192,0.06)', color: 'var(--private-blue)', fontWeight: 500 }}>{s}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                                {jobs.length === 0 && (
                                    <div className="no-results">
                                        <Building2 size={48} style={{ color: 'var(--text-muted)' }} />
                                        <h3>{language === 'hi' ? 'कोई जॉब नहीं मिली' : 'No jobs found'}</h3>
                                        <p>{language === 'hi' ? 'अपने फ़िल्टर बदलकर देखें' : 'Try changing your filters'}</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style jsx>{`
        .page-header { padding: 30px 0; color: white; }
        .filter-toggle-btn { display: none; align-items: center; gap: 6px; padding: 10px 20px; border-radius: var(--radius-md); background: var(--bg-white); border: 1px solid var(--border); font-weight: 600; cursor: pointer; margin-bottom: 16px; }
        .pj-sidebar { background: var(--bg-white); border-radius: var(--radius-lg); padding: 20px; border: 1px solid var(--border-light); height: fit-content; position: sticky; top: 180px; }
        .fg { margin-bottom: 16px; }
        .fg label { display: block; font-size: 0.8rem; font-weight: 600; margin-bottom: 6px; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.05em; }
        .close-btn { display: none; background: none; border: none; cursor: pointer; }
        @media (max-width: 768px) {
          .filter-toggle-btn { display: flex; }
          .pj-sidebar { display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; z-index: 200; border-radius: 0; overflow-y: auto; }
          .pj-sidebar.open { display: block; }
          .close-btn { display: block; }
          div[style*="grid-template-columns: 280px"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}
