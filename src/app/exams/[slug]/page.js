'use client';
import { use } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { MOCK_GOVT_EXAMS, MOCK_GOVT_VACANCIES } from '@/lib/data';
import { formatSalary, formatSalaryRange, formatCount, getEducationLabel } from '@/lib/utils';
import { ChevronRight, BookOpen, Users, GraduationCap, Calendar, MapPin, Bookmark, Share2, ExternalLink, Award, Clock, FileText } from 'lucide-react';

export default function ExamDetailPage({ params }) {
    const resolvedParams = use(params);
    const { language } = useStore();
    const exam = MOCK_GOVT_EXAMS.find(e => e.slug === resolvedParams.slug);

    if (!exam) {
        return (
            <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
                <h2>{language === 'hi' ? 'परीक्षा नहीं मिली' : 'Exam Not Found'}</h2>
                <Link href="/exams" className="btn btn-primary" style={{ marginTop: 16 }}>← Back to Exams</Link>
            </div>
        );
    }

    const relatedVacancies = MOCK_GOVT_VACANCIES.filter(v => v.examId === exam.id);

    return (
        <div style={{ paddingBottom: 80 }}>
            {/* Hero */}
            <div style={{ background: 'linear-gradient(135deg, #1A237E, #283593)', padding: '30px 0', color: 'white' }}>
                <div className="container">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', opacity: 0.8, marginBottom: 12 }}>
                        <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
                        <ChevronRight size={14} />
                        <Link href="/exams" style={{ color: 'white', textDecoration: 'none' }}>Exams</Link>
                        <ChevronRight size={14} />
                        <span>{exam.shortName}</span>
                    </div>
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'white', marginBottom: 6 }}>{exam.name}</h1>
                    <p style={{ opacity: 0.85, marginBottom: 16 }}>{exam.conductingBody}</p>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <span className="badge" style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>{exam.category.toUpperCase()}</span>
                        <span className="badge" style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>{exam.examFrequency}</span>
                        <span className="badge" style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>{exam.examLevel}</span>
                    </div>
                </div>
            </div>

            <div className="container" style={{ paddingTop: 30 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        {/* Quick Stats */}
                        <div className="card"><div className="card-body">
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                                {[
                                    { icon: <Users size={20} />, label: language === 'hi' ? 'अनुमानित वैकेंसी' : 'Approx. Vacancies', value: formatCount(exam.approxVacancies) },
                                    { icon: <GraduationCap size={20} />, label: language === 'hi' ? 'न्यूनतम योग्यता' : 'Min. Education', value: getEducationLabel(exam.minEducation) },
                                    { icon: <Calendar size={20} />, label: language === 'hi' ? 'आयु सीमा' : 'Age Limit', value: `${exam.minAge}-${exam.maxAge} yrs` },
                                    { icon: <Award size={20} />, label: language === 'hi' ? 'वेतन' : 'Salary Range', value: formatSalaryRange(exam.payScaleMin, exam.payScaleMax) },
                                ].map((s, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <div style={{ color: 'var(--primary)' }}>{s.icon}</div>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{s.label}</div>
                                            <strong style={{ fontSize: '0.95rem' }}>{s.value}</strong>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div></div>

                        {/* About */}
                        <div className="card"><div className="card-body">
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>📋 {language === 'hi' ? 'परीक्षा के बारे में' : 'About This Exam'}</h3>
                            <p className="hindi-text" style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>{exam.description}</p>
                        </div></div>

                        {/* Eligibility */}
                        <div className="card"><div className="card-body">
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>✅ {language === 'hi' ? 'पात्रता' : 'Eligibility'}</h3>
                            <p className="hindi-text" style={{ lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: 16 }}>{exam.eligibilitySummary}</p>
                            <table className="data-table">
                                <tbody>
                                    <tr><td>{language === 'hi' ? 'न्यूनतम शिक्षा' : 'Min. Education'}</td><td><strong>{getEducationLabel(exam.minEducation)}</strong></td></tr>
                                    <tr><td>{language === 'hi' ? 'आयु सीमा' : 'Age Limit'}</td><td><strong>{exam.minAge} - {exam.maxAge} {language === 'hi' ? 'वर्ष (General)' : 'years (General)'}</strong></td></tr>
                                    <tr><td>{language === 'hi' ? 'परीक्षा स्तर' : 'Exam Level'}</td><td><strong>{exam.examLevel}</strong></td></tr>
                                    <tr><td>{language === 'hi' ? 'परीक्षा प्रकार' : 'Exam Type'}</td><td><strong>{exam.examType}</strong></td></tr>
                                </tbody>
                            </table>
                        </div></div>

                        {/* Selection Stages */}
                        {exam.selectionStages && (
                            <div className="card"><div className="card-body">
                                <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>🎯 {language === 'hi' ? 'चयन प्रक्रिया' : 'Selection Process'}</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    {exam.selectionStages.map((stage, i) => (
                                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)' }}>
                                            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                                            <div style={{ flex: 1 }}>
                                                <strong>{stage.stage}</strong>
                                                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginLeft: 8 }}>({stage.type})</span>
                                            </div>
                                            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{stage.marks} Marks</span>
                                        </div>
                                    ))}
                                </div>
                            </div></div>
                        )}

                        {/* Job Profile */}
                        {exam.jobProfile && (
                            <div className="card"><div className="card-body">
                                <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>💼 {language === 'hi' ? 'जॉब प्रोफाइल' : 'Job Profile After Selection'}</h3>
                                <p className="hindi-text" style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>{exam.jobProfile}</p>
                            </div></div>
                        )}

                        {/* Related Vacancies */}
                        {relatedVacancies.length > 0 && (
                            <div className="card"><div className="card-body">
                                <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>📢 {language === 'hi' ? 'चालू वैकेंसी' : 'Current Vacancies'}</h3>
                                {relatedVacancies.map(v => (
                                    <Link href={`/govt-jobs/${v.slug}`} key={v.id} style={{ display: 'block', textDecoration: 'none', color: 'inherit', padding: '12px', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', marginBottom: 8 }}>
                                        <strong style={{ fontSize: '0.95rem' }}>{v.title}</strong>
                                        <div style={{ display: 'flex', gap: 12, marginTop: 6, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                                            <span><Users size={13} /> {v.totalVacancies?.toLocaleString('en-IN')} Posts</span>
                                            <span><Clock size={13} /> Last: {new Date(v.applyEndDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div></div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <aside>
                        <div className="card" style={{ position: 'sticky', top: 180 }}>
                            <div className="card-body">
                                <div style={{ textAlign: 'center', marginBottom: 16 }}>
                                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 4 }}>{language === 'hi' ? 'व्यूज' : 'Views'}</div>
                                    <strong style={{ fontSize: '1.4rem' }}>{formatCount(exam.viewCount)}</strong>
                                </div>

                                {exam.officialWebsite && (
                                    <a href={exam.officialWebsite} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ width: '100%', marginBottom: 10 }}>
                                        Official Website <ExternalLink size={14} />
                                    </a>
                                )}

                                <Link href="/preparation" className="btn btn-secondary" style={{ width: '100%', marginBottom: 10 }}>
                                    📚 {language === 'hi' ? 'तैयारी शुरू करें' : 'Start Preparing'}
                                </Link>

                                <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                                    <button className="btn btn-ghost" style={{ flex: 1 }}><Bookmark size={16} /> Save</button>
                                    <button className="btn btn-ghost" style={{ flex: 1 }}><Share2 size={16} /> Share</button>
                                </div>

                                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: 14, fontSize: '0.85rem' }}>
                                    {[
                                        [language === 'hi' ? 'परीक्षा आवृत्ति' : 'Frequency', exam.examFrequency],
                                        [language === 'hi' ? 'कुल चरण' : 'Total Stages', exam.totalStages],
                                        [language === 'hi' ? 'पे ग्रेड' : 'Pay Grade', exam.payGrade],
                                        [language === 'hi' ? 'पोस्टिंग' : 'Posting', exam.postingType || 'All India'],
                                    ].map(([l, v]) => (
                                        <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                                            <span style={{ color: 'var(--text-secondary)' }}>{l}</span>
                                            <strong>{v}</strong>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            <style jsx>{`
        @media (max-width: 1024px) {
          div[style*="repeat(4, 1fr)"] { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 768px) {
          div[style*="1fr 340px"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}
