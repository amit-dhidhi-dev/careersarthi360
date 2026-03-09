'use client';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import {
    Calculator, Image as ImageIcon, CheckCircle2, FileText,
    ArrowRight, Sparkles, Shield, IndianRupee, Clock
} from 'lucide-react';

const TOOLS = [
    {
        id: 'age-calculator',
        href: '/age-calculator',
        icon: Clock,
        title: 'Age Calculator',
        titleHi: 'आयु कैलकुलेटर',
        desc: 'Calculate exact age for exam eligibility.',
        descHi: 'परीक्षा पात्रता के लिए सटीक आयु की गणना करें।',
        color: '#5E35B1'
    },
    {
        id: 'photo-resizer',
        href: '/photo-resizer',
        icon: ImageIcon,
        title: 'Photo Resizer',
        titleHi: 'फोटो रिसाइज़र',
        desc: 'Resize photos for govt forms (20kb/50kb).',
        descHi: 'सरकारी फॉर्म के लिए फोटो का साइज बदलें।',
        color: '#1E88E5'
    },
    {
        id: 'salary-calculator',
        href: '/salary-calculator',
        icon: IndianRupee,
        title: 'Salary Calculator',
        titleHi: 'सैलरी कैलकुलेटर',
        desc: 'Estimate in-hand salary as per 7th CPC.',
        descHi: '7वें वेतन आयोग के अनुसार इन-हैंड सैलरी जानें।',
        color: '#43A047'
    },
    {
        id: 'eligibility-checker',
        href: '/eligibility-checker',
        icon: CheckCircle2,
        title: 'Eligibility Checker',
        titleHi: 'पात्रता जाँच',
        desc: 'Check if you qualify for specific exams.',
        descHi: 'देखें कि क्या आप विशिष्ट परीक्षाओं के लिए पात्र हैं।',
        color: '#FB8C00'
    },
    {
        id: 'document-checklist',
        href: '/document-checklist',
        icon: FileText,
        title: 'Document Checklist',
        titleHi: 'दस्तावेज़ सूची',
        desc: 'List of essential documents for applications.',
        descHi: 'आवेदनों के लिए आवश्यक दस्तावेजों की सूची।',
        color: '#00897B'
    }
];

export default function ToolsPage() {
    const { language } = useStore();

    return (
        <div style={{ paddingBottom: 80 }}>
            {/* Header Area */}
            <div style={{ background: 'linear-gradient(135deg, var(--primary-dark), var(--primary))', padding: '60px 0', color: 'white' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.1)', padding: '6px 16px', borderRadius: 99, marginBottom: 20, fontSize: '0.85rem' }}>
                        <Sparkles size={16} color="#FFD54F" />
                        <span>{language === 'hi' ? 'स्मार्ट टूल्स आपके करियर के लिए' : 'Smart Tools for Your Career'}</span>
                    </div>
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: 12 }}>
                        🛠️ {language === 'hi' ? 'करियर टूल्स' : 'Candidate Utilities'}
                    </h1>
                    <p style={{ opacity: 0.85, maxWidth: 600, margin: '0 auto' }}>
                        {language === 'hi'
                            ? 'फॉर्म भरने, पात्रता जांचने और सैलरी कैलकुलेशन के लिए हमारे फ्री टूल्स का उपयोग करें'
                            : 'Use our free tools to simplify form filling, check eligibility, and estimate salaries.'}
                    </p>
                </div>
            </div>

            {/* Tools Grid */}
            <div className="container" style={{ marginTop: -40 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
                    {TOOLS.map((tool) => (
                        <Link key={tool.id} href={tool.href} className="card tool-card" style={{ textDecoration: 'none', color: 'inherit', transition: 'all 0.3s' }}>
                            <div className="card-body" style={{ padding: 30 }}>
                                <div style={{
                                    width: 56,
                                    height: 56,
                                    borderRadius: '16px',
                                    background: `${tool.color}15`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: 20,
                                    color: tool.color
                                }}>
                                    <tool.icon size={28} />
                                </div>
                                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: 8 }}>
                                    {language === 'hi' ? tool.titleHi : tool.title}
                                </h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5, marginBottom: 20 }}>
                                    {language === 'hi' ? tool.descHi : tool.desc}
                                </p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: tool.color, fontWeight: 700, fontSize: '0.85rem' }}>
                                    {language === 'hi' ? 'उपयोग करें' : 'Open Tool'} <ArrowRight size={14} />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Info Section */}
                <div className="card" style={{ marginTop: 60, background: '#F5F5F5', border: 'none' }}><div className="card-body" style={{ display: 'flex', gap: 30, alignItems: 'center', padding: 40 }}>
                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Shield size={32} color="var(--primary)" />
                    </div>
                    <div>
                        <h4 style={{ marginBottom: 8 }}>{language === 'hi' ? 'सुरक्षित और तेज़' : 'Secure & Fast'}</h4>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            {language === 'hi'
                                ? 'हमारा फोटो रिसाइज़र पूरी तरह से आपके ब्राउज़र में काम करता है। आपकी फोटो हमारे सर्वर पर अपलोड नहीं होती है।'
                                : 'Our photo resizer works entirely in your browser. Your private photos never leave your device.'}
                        </p>
                    </div>
                </div></div>
            </div>

            <style jsx>{`
                .tool-card:hover { 
                    transform: translateY(-8px); 
                    box-shadow: 0 12px 24px rgba(0,0,0,0.1);
                    border-color: var(--primary-light);
                }
            `}</style>
        </div>
    );
}
