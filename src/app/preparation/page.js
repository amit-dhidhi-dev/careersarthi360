'use client';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { BookOpen, Download, Play, FileText, Clock, Users, Star, ChevronRight, Search } from 'lucide-react';

const MOCK_SUBJECTS = [
    { id: 'gk', icon: '🌍', name: 'General Knowledge', nameHi: 'सामान्य ज्ञान', topics: 120, type: 'Notes + Quiz' },
    { id: 'math', icon: '📐', name: 'Quantitative Aptitude', nameHi: 'गणित', topics: 85, type: 'Formula + Practice' },
    { id: 'reasoning', icon: '🧩', name: 'Reasoning Ability', nameHi: 'रीजनिंग', topics: 65, type: 'Tricks + Practice' },
    { id: 'english', icon: '📖', name: 'English Language', nameHi: 'अंग्रेजी', topics: 50, type: 'Grammar + Vocabulary' },
    { id: 'hindi', icon: '📝', name: 'Hindi Language', nameHi: 'हिंदी भाषा', topics: 40, type: 'व्याकरण + निबंध' },
    { id: 'current', icon: '📰', name: 'Current Affairs', nameHi: 'करेंट अफेयर्स', topics: 200, type: 'Daily Updates' },
];

const MOCK_RESOURCES = [
    { title: 'SSC CGL Previous Year Papers (2019-2024)', type: 'PDF', downloads: '45K', icon: '📄' },
    { title: 'IBPS PO Complete Study Material', type: 'PDF', downloads: '32K', icon: '📚' },
    { title: 'Railway NTPC Mock Tests (20 Sets)', type: 'Quiz', downloads: '28K', icon: '📝' },
    { title: 'Daily Current Affairs — January 2025', type: 'PDF', downloads: '18K', icon: '📰' },
    { title: 'Quantitative Aptitude Formulas Handbook', type: 'PDF', downloads: '56K', icon: '📐' },
    { title: 'Reasoning Tricks — Short Methods', type: 'Video', downloads: '22K', icon: '🧩' },
];

export default function PreparationPage() {
    const { language } = useStore();

    return (
        <div style={{ paddingBottom: 80 }}>
            <div style={{ background: 'linear-gradient(135deg, #6A1B9A, #8E24AA, #AB47BC)', padding: '30px 0', color: 'white' }}>
                <div className="container">
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'white', marginBottom: 6 }}>
                        📚 {language === 'hi' ? 'तैयारी केंद्र (Study Hub)' : 'Preparation Hub (Study Center)'}
                    </h1>
                    <p style={{ opacity: 0.9 }}>{language === 'hi' ? 'विषय-वार नोट्स, पिछले साल के पेपर, मॉक टेस्ट — सब एक जगह' : 'Subject-wise notes, previous year papers, mock tests — all in one place'}</p>
                </div>
            </div>

            <div className="container" style={{ paddingTop: 30 }}>
                {/* Subjects Grid */}
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: 20 }}>
                    📌 {language === 'hi' ? 'विषय-वार तैयारी' : 'Subject-wise Preparation'}
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 40 }}>
                    {MOCK_SUBJECTS.map(sub => (
                        <div key={sub.id} className="card" style={{ cursor: 'pointer' }}>
                            <div className="card-body" style={{ textAlign: 'center' }}>
                                <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: 8 }}>{sub.icon}</span>
                                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', marginBottom: 2 }}>{sub.name}</h4>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-hindi)' }}>{sub.nameHi}</span>
                                <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 10, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                                    <span><BookOpen size={12} /> {sub.topics} Topics</span>
                                    <span>{sub.type}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Resources */}
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: 20 }}>
                    📥 {language === 'hi' ? 'लोकप्रिय स्टडी मटेरियल' : 'Popular Study Materials'}
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {MOCK_RESOURCES.map((res, i) => (
                        <div key={i} className="card" style={{ cursor: 'pointer' }}>
                            <div className="card-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                                    <span style={{ fontSize: '1.8rem' }}>{res.icon}</span>
                                    <div>
                                        <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>{res.title}</h4>
                                        <div style={{ display: 'flex', gap: 12, fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
                                            <span className="badge" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>{res.type}</span>
                                            <span><Download size={12} /> {res.downloads} downloads</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="btn btn-primary btn-sm">
                                    <Download size={14} /> {language === 'hi' ? 'डाउनलोड' : 'Download'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Mock Tests CTA */}
                <div style={{ background: 'linear-gradient(135deg, #6A1B9A, #8E24AA)', borderRadius: 'var(--radius-xl)', padding: '40px', color: 'white', marginTop: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
                    <div>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: 8, color: 'white' }}>
                            🎯 {language === 'hi' ? 'Mock Test Series' : 'Mock Test Series'}
                        </h3>
                        <p style={{ opacity: 0.9 }}>
                            {language === 'hi' ? 'SSC, Banking, Railway — रोज़ नए mock tests • लाखों students compete करते हैं' : 'SSC, Banking, Railway — Daily new mock tests with lakhs of students'}
                        </p>
                    </div>
                    <button className="btn btn-secondary btn-lg">
                        <Play size={18} /> {language === 'hi' ? 'टेस्ट शुरू करें' : 'Start Practice'}
                    </button>
                </div>
            </div>

            <style jsx>{`
        @media (max-width: 768px) {
          div[style*="repeat(3, 1fr)"] { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          div[style*="repeat(3, 1fr)"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}
