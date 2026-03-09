'use client';
import { useState } from 'react';
import { useSuspenseQuery, useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { EXAM_CATEGORIES } from '@/lib/data';
import { formatSalary, formatCount } from '@/lib/utils';
import { Search, BookOpen, Calendar, Users, TrendingUp, ChevronRight, GraduationCap, Clock, Building2 } from 'lucide-react';

const fetchExams = async ({ queryKey }) => {
    const [_key, { category, search }] = queryKey;
    const params = new URLSearchParams({ category: category || '', search: search || '' });
    const res = await fetch(`/api/exams?${params.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
};

export default function ExamsPage() {
    const { language } = useStore();
    const searchParams = useSearchParams();
    const category = searchParams.get('category');
    const [searchQuery, setSearchQuery] = useState('');

    const { data, isLoading, isError } = useQuery({
        queryKey: ['exams', { category, search: searchQuery }],
        queryFn: fetchExams,
    });

    const exams = data?.exams || [];

    return (
        <div>
            <div style={{ background: 'linear-gradient(135deg, #1A237E, #3949AB)', padding: '30px 0', color: 'white' }}>
                <div className="container">
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'white', marginBottom: 6 }}>
                        {language === 'hi' ? '📚 सरकारी परीक्षा हब' : '📚 Government Exam Hub'}
                    </h1>
                    <p style={{ opacity: 0.9 }}>{language === 'hi' ? 'सभी प्रमुख परीक्षाओं की जानकारी एक जगह' : 'Information about all major exams in one place'}</p>
                </div>
            </div>

            <div className="container" style={{ padding: '30px 0 60px' }}>
                {/* Category Grid */}
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: 20 }}>
                    {language === 'hi' ? '🏷️ कैटेगरी' : '🏷️ Categories'}
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 40 }}>
                    {EXAM_CATEGORIES.map(cat => (
                        <Link href={`/exams?category=${cat.id}`} key={cat.id} className="card" style={{ textDecoration: 'none', color: 'inherit', textAlign: 'center' }}>
                            <div className="card-body">
                                <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: 8 }}>{cat.icon}</span>
                                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>{cat.name}</h4>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-hindi)' }}>{cat.nameHi}</span>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* All Exams */}
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: 20 }}>
                    {category ? (EXAM_CATEGORIES.find(c => c.id === category)?.name || 'Exams') : (language === 'hi' ? '📋 प्रमुख परीक्षाएं' : '📋 Major Exams')}
                </h2>

                {isLoading ? (
                    <div className="flex-center" style={{ padding: 60 }}><div className="spinner-lg" /></div>
                ) : isError ? (
                    <div className="no-results">
                        <Building2 size={48} color="#D32F2F" />
                        <h3>{language === 'hi' ? 'डेटा लोड करने में समस्या' : 'Failed to load data'}</h3>
                        <button className="btn btn-primary" onClick={() => window.location.reload()}>Retry</button>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        {exams.map(exam => (
                            <Link href={`/exams/${exam.slug}`} key={exam.id} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div className="card-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                                            <span className="badge badge-govt">{exam.category.toUpperCase()}</span>
                                            {exam.isActive && <span className="badge badge-active">Active</span>}
                                        </div>
                                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: 4 }}>{exam.name}</h3>
                                        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{exam.conductingBody}</p>
                                    </div>
                                    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                                        <div style={{ textAlign: 'center' }}>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>{language === 'hi' ? 'वैकेंसी' : 'Vacancies'}</div>
                                            <strong style={{ fontSize: '1.1rem', color: 'var(--success)' }}>{formatCount(exam.approxVacancies)}</strong>
                                        </div>
                                        <div style={{ textAlign: 'center' }}>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>{language === 'hi' ? 'वेतन' : 'Salary'}</div>
                                            <strong style={{ fontSize: '0.9rem' }}>{formatSalary(exam.payScaleMin)}+</strong>
                                        </div>
                                        <div style={{ textAlign: 'center' }}>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>{language === 'hi' ? 'योग्यता' : 'Education'}</div>
                                            <strong style={{ fontSize: '0.85rem' }}>{exam.minEducation === 'graduation' ? 'Grad.' : '12th'}</strong>
                                        </div>
                                    </div>
                                    <ChevronRight size={20} style={{ color: 'var(--text-muted)' }} />
                                </div>
                            </Link>
                        ))}
                        {exams.length === 0 && (
                            <div className="no-results">
                                <BookOpen size={48} style={{ color: 'var(--text-muted)' }} />
                                <h3>{language === 'hi' ? 'कोई परीक्षा नहीं मिली' : 'No exams found'}</h3>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <style jsx>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: repeat(4"] { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
        </div>
    );
}
