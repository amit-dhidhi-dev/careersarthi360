'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import {
    Search, SlidersHorizontal, X, MapPin,
    Users, GraduationCap, Clock, Bookmark,
    Share2, Building2
} from 'lucide-react';
import { useDebounce } from '@/hooks/useDebounce';
import { useStore } from '@/lib/store';
import {
    formatSalary, formatSalaryRange, daysRemaining,
    formatDate, formatCount, truncate, getStatusInfo,
    getEducationLabel
} from '@/lib/utils';
import { INDIAN_STATES, EXAM_CATEGORIES } from '@/lib/data';

const fetchGovtJobs = async ({ queryKey }) => {
    const [_key, { search, state, category, status }] = queryKey;
    const params = new URLSearchParams({ search, state, category: category || '', status });
    const res = await fetch(`/api/jobs/govt?${params.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
};

export default function GovtJobsPage() {
    const { language } = useStore();
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({ state: '', category: '', education: '', status: 'all', sortBy: 'latest' });
    const [searchQuery, setSearchQuery] = useState('');
    const debouncedSearch = useDebounce(searchQuery, 500);

    const { data, isLoading, isError } = useQuery({
        queryKey: ['govt-jobs', { search: debouncedSearch, state: filters.state, category: filters.category, status: filters.status }],
        queryFn: fetchGovtJobs,
    });

    const vacancies = data?.vacancies || [];
    const totalCount = data?.pagination?.total || 0;

    return (
        <div className="listing-page">
            {/* Page Header */}
            <div className="page-header gradient-govt">
                <div className="container">
                    <h1 className="page-title">
                        {language === 'hi' ? '🏛️ सरकारी नौकरी — ताज़ा वैकेंसी' : '🏛️ Government Jobs — Latest Vacancies'}
                    </h1>
                    <p className="page-subtitle">
                        {language === 'hi'
                            ? `${totalCount} वैकेंसी मिलीं — आज ही आवेदन करें!`
                            : `${totalCount} vacancies found — Apply today!`
                        }
                    </p>
                </div>
            </div>

            <div className="container listing-container">
                {/* Mobile Filter Toggle */}
                <button className="filter-toggle" onClick={() => setShowFilters(!showFilters)}>
                    <SlidersHorizontal size={18} />
                    {language === 'hi' ? 'फ़िल्टर' : 'Filters'}
                </button>

                <div className="listing-layout">
                    {/* Sidebar Filters */}
                    <aside className={`filter-sidebar ${showFilters ? 'open' : ''}`}>
                        <div className="filter-header">
                            <h3>{language === 'hi' ? 'फ़िल्टर' : 'Filters'}</h3>
                            <button className="filter-close" onClick={() => setShowFilters(false)}><X size={20} /></button>
                        </div>

                        {/* Search */}
                        <div className="filter-group">
                            <label>{language === 'hi' ? 'खोजें' : 'Search'}</label>
                            <div style={{ position: 'relative' }}>
                                <Search size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                <input
                                    type="text"
                                    className="input"
                                    style={{ paddingLeft: 36 }}
                                    placeholder={language === 'hi' ? 'वैकेंसी खोजें...' : 'Search vacancies...'}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* State Filter */}
                        <div className="filter-group">
                            <label>{language === 'hi' ? 'राज्य' : 'State'}</label>
                            <select className="input" value={filters.state} onChange={(e) => setFilters(f => ({ ...f, state: e.target.value }))}>
                                <option value="">{language === 'hi' ? 'सभी राज्य' : 'All States'}</option>
                                {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>

                        {/* Category Filter */}
                        <div className="filter-group">
                            <label>{language === 'hi' ? 'कैटेगरी' : 'Category'}</label>
                            <select className="input" value={filters.category} onChange={(e) => setFilters(f => ({ ...f, category: e.target.value }))}>
                                <option value="">{language === 'hi' ? 'सभी कैटेगरी' : 'All Categories'}</option>
                                {EXAM_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
                            </select>
                        </div>

                        {/* Status Filter */}
                        <div className="filter-group">
                            <label>{language === 'hi' ? 'स्थिति' : 'Status'}</label>
                            <select className="input" value={filters.status} onChange={(e) => setFilters(f => ({ ...f, status: e.target.value }))}>
                                <option value="all">{language === 'hi' ? 'सभी' : 'All'}</option>
                                <option value="active">{language === 'hi' ? 'चालू' : 'Active'}</option>
                                <option value="upcoming">{language === 'hi' ? 'आगामी' : 'Upcoming'}</option>
                                <option value="closed">{language === 'hi' ? 'बंद' : 'Closed'}</option>
                            </select>
                        </div>

                        {/* Sort */}
                        <div className="filter-group">
                            <label>{language === 'hi' ? 'क्रम' : 'Sort By'}</label>
                            <select className="input" value={filters.sortBy} onChange={(e) => setFilters(f => ({ ...f, sortBy: e.target.value }))}>
                                <option value="latest">{language === 'hi' ? 'नवीनतम' : 'Latest'}</option>
                                <option value="closing">{language === 'hi' ? 'जल्दी बंद होने वाले' : 'Closing Soon'}</option>
                                <option value="vacancies">{language === 'hi' ? 'अधिक वैकेंसी' : 'Most Vacancies'}</option>
                                <option value="salary">{language === 'hi' ? 'अधिक सैलरी' : 'Highest Pay'}</option>
                            </select>
                        </div>
                    </aside>

                    {/* Results */}
                    <div className="listing-results">
                        <div className="results-header">
                            <span className="results-count">
                                {language === 'hi' ? `${totalCount} वैकेंसी मिलीं` : `${totalCount} vacancies found`}
                            </span>
                        </div>

                        {isLoading ? (
                            <div className="flex-center" style={{ padding: 100 }}>
                                <div className="spinner-lg" />
                            </div>
                        ) : isError ? (
                            <div className="no-results">
                                <Building2 size={48} color="#D32F2F" />
                                <h3>{language === 'hi' ? 'डेटा लोड करने में समस्या' : 'Failed to load data'}</h3>
                                <button className="btn btn-primary" onClick={() => window.location.reload()}>Retry</button>
                            </div>
                        ) : (
                            <div className="results-grid">
                                {vacancies.map((vacancy) => {
                                    const days = daysRemaining(vacancy.applyEndDate);
                                    const statusInfo = getStatusInfo(vacancy.status);
                                    return (
                                        <Link href={`/govt-jobs/${vacancy.slug}`} key={vacancy.id} className="vacancy-list-card card">
                                            <div className="card-body">
                                                <div className="vlc-top">
                                                    <div className="vlc-badges">
                                                        <span className={`badge ${statusInfo.class}`}>{language === 'hi' ? statusInfo.labelHi : statusInfo.label}</span>
                                                        {vacancy.isFeatured && <span className="badge badge-featured">⭐ Featured</span>}
                                                    </div>
                                                    <div className="vlc-actions">
                                                        <button className="btn btn-ghost btn-icon" aria-label="Save"><Bookmark size={16} /></button>
                                                        <button className="btn btn-ghost btn-icon" aria-label="Share"><Share2 size={16} /></button>
                                                    </div>
                                                </div>

                                                <h3 className="vlc-title">{vacancy.title}</h3>
                                                <p className="vlc-dept">{vacancy.department} {vacancy.ministry ? `• ${vacancy.ministry}` : ''}</p>

                                                <div className="vlc-meta-grid">
                                                    <div className="vlc-meta">
                                                        <Users size={15} />
                                                        <div>
                                                            <strong>{vacancy.totalVacancies?.toLocaleString('en-IN')}</strong>
                                                            <span>{language === 'hi' ? 'पद' : 'Posts'}</span>
                                                        </div>
                                                    </div>
                                                    <div className="vlc-meta">
                                                        <GraduationCap size={15} />
                                                        <div>
                                                            <strong>{getEducationLabel(vacancy.minEducation)}</strong>
                                                            <span>{language === 'hi' ? 'योग्यता' : 'Qualification'}</span>
                                                        </div>
                                                    </div>
                                                    <div className="vlc-meta">
                                                        <MapPin size={15} />
                                                        <div>
                                                            <strong>{vacancy.state || (language === 'hi' ? 'अखिल भारतीय' : 'All India')}</strong>
                                                            <span>{language === 'hi' ? 'स्थान' : 'Location'}</span>
                                                        </div>
                                                    </div>
                                                    <div className="vlc-meta salary">
                                                        <span className="vlc-salary-label">{language === 'hi' ? 'वेतन' : 'Salary'}</span>
                                                        <strong className="vlc-salary">{formatSalaryRange(vacancy.payScaleMin, vacancy.payScaleMax)}</strong>
                                                    </div>
                                                </div>

                                                <div className="vlc-footer">
                                                    <div className={`vlc-deadline ${days !== null && days <= 7 ? 'urgent' : ''}`}>
                                                        <Clock size={14} />
                                                        <span>
                                                            {language === 'hi' ? 'अंतिम तिथि:' : 'Last Date:'} {formatDate(vacancy.applyEndDate)}
                                                            {days !== null && days > 0 && ` (${days} ${language === 'hi' ? 'दिन बाकी' : 'days left'})`}
                                                        </span>
                                                    </div>
                                                    <span className="vlc-apply btn btn-success btn-sm">
                                                        {language === 'hi' ? 'विस्तार देखें →' : 'View Details →'}
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        )}

                        {!isLoading && vacancies.length === 0 && (
                            <div className="no-results">
                                <Building2 size={48} style={{ color: 'var(--text-muted)' }} />
                                <h3>{language === 'hi' ? 'कोई वैकेंसी नहीं मिली' : 'No vacancies found'}</h3>
                                <p>{language === 'hi' ? 'अपने फ़िल्टर बदलकर देखें' : 'Try changing your filters'}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style jsx>{`
        .page-header { padding: 30px 0; color: white; }
        .page-title { font-family: var(--font-display); font-size: 1.8rem; color: white; margin-bottom: 6px; }
        .page-subtitle { opacity: 0.9; font-size: 0.95rem; }
        .listing-container { padding: 30px 0 60px; }
        .filter-toggle {
          display: none; align-items: center; gap: 6px;
          padding: 10px 20px; border-radius: var(--radius-md);
          background: var(--bg-white); border: 1px solid var(--border);
          font-weight: 600; cursor: pointer; margin-bottom: 16px;
        }
        .listing-layout { display: grid; grid-template-columns: 280px 1fr; gap: 24px; }
        .filter-sidebar {
          background: var(--bg-white); border-radius: var(--radius-lg); padding: 20px;
          border: 1px solid var(--border-light); height: fit-content; position: sticky; top: 180px;
        }
        .filter-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
        .filter-header h3 { font-family: var(--font-display); font-size: 1.1rem; }
        .filter-close { display: none; background: none; border: none; cursor: pointer; }
        .filter-group { margin-bottom: 16px; }
        .filter-group label { display: block; font-size: 0.8rem; font-weight: 600; margin-bottom: 6px; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.05em; }
        .results-header { margin-bottom: 16px; }
        .results-count { font-size: 0.9rem; color: var(--text-secondary); }
        .results-grid { display: flex; flex-direction: column; gap: 16px; }
        .vacancy-list-card { text-decoration: none; color: inherit; border-left: 4px solid var(--success); }
        .vlc-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; }
        .vlc-badges { display: flex; gap: 6px; flex-wrap: wrap; }
        .vlc-actions { display: flex; gap: 4px; }
        .vlc-title { font-family: var(--font-display); font-size: 1.1rem; font-weight: 700; margin-bottom: 4px; line-height: 1.3; }
        .vlc-dept { font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 14px; }
        .vlc-meta-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 14px; padding: 12px; background: var(--bg-primary); border-radius: var(--radius-md); }
        .vlc-meta { display: flex; align-items: center; gap: 8px; font-size: 0.82rem; color: var(--text-secondary); }
        .vlc-meta strong { display: block; color: var(--text-primary); font-size: 0.9rem; }
        .vlc-meta span { font-size: 0.7rem; }
        .vlc-meta.salary { flex-direction: column; align-items: flex-start; }
        .vlc-salary-label { font-size: 0.7rem; color: var(--text-muted); }
        .vlc-salary { color: var(--success); font-size: 0.95rem !important; }
        .vlc-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 12px; border-top: 1px solid var(--border-light); }
        .vlc-deadline { display: flex; align-items: center; gap: 6px; font-size: 0.82rem; color: var(--text-secondary); }
        .vlc-deadline.urgent { color: #D32F2F; font-weight: 600; }
        .no-results { text-align: center; padding: 60px 20px; color: var(--text-muted); }
        .no-results h3 { margin: 12px 0 4px; color: var(--text-secondary); }

        @media (max-width: 1024px) {
          .vlc-meta-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .filter-toggle { display: flex; }
          .listing-layout { grid-template-columns: 1fr; }
          .filter-sidebar {
            display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0;
            z-index: 200; border-radius: 0; overflow-y: auto; padding: 20px;
          }
          .filter-sidebar.open { display: block; }
          .filter-close { display: block; }
          .vlc-meta-grid { grid-template-columns: 1fr 1fr; }
          .vlc-footer { flex-direction: column; gap: 10px; align-items: flex-start; }
        }
      `}</style>
        </div>
    );
}
