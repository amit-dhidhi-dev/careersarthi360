'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { Wrench, Camera, FileText, Calculator, Calendar, CheckCircle2, Upload, Download, RefreshCw, Crop, Image } from 'lucide-react';

export default function FormHelpPage() {
    const { language } = useStore();

    const TOOLS = [
        {
            id: 'photo-resizer',
            icon: '📸',
            name: language === 'hi' ? 'Photo Resizer' : 'Photo Resizer',
            desc: language === 'hi' ? 'Government form ke liye photo resize karein — 3.5x4.5cm, 20KB-50KB, JPG' : 'Resize photos for government form — 3.5x4.5cm, 20KB-50KB, JPG',
            tags: ['SSC', 'Railway', 'UPSC', 'Banking'],
        },
        {
            id: 'signature-resizer',
            icon: '✍️',
            name: language === 'hi' ? 'Signature Resizer' : 'Signature Resizer',
            desc: language === 'hi' ? 'Signature ka size adjust karein — sarkari form ke requirements ke hisab se' : 'Adjust signature size per government form requirements',
            tags: ['SSC', 'Railway', 'Banking'],
        },
        {
            id: 'document-checklist',
            icon: '📋',
            name: language === 'hi' ? 'Document Checklist' : 'Document Checklist',
            desc: language === 'hi' ? 'Har exam ke liye zaroori documents ki list — kuch bhi miss mat karo' : 'Complete document list for each exam — don\'t miss anything',
            tags: ['All Exams'],
        },
        {
            id: 'age-calculator',
            icon: '🎂',
            name: language === 'hi' ? 'Age Calculator' : 'Age Calculator',
            desc: language === 'hi' ? 'Cutoff date ke hisab se exact age nikalein — OBC/SC/ST relaxation ke saath' : 'Calculate exact age on cutoff date with category relaxation',
            tags: ['All Exams', 'Eligibility'],
        },
        {
            id: 'salary-calculator',
            icon: '💰',
            name: language === 'hi' ? '7th CPC Salary Calculator' : '7th CPC Salary Calculator',
            desc: language === 'hi' ? 'Government job ka in-hand salary calculate karein — DA, HRA, TA sab included' : 'Calculate in-hand government salary — DA, HRA, TA all included',
            tags: ['Salary', 'Govt Job'],
        },
        {
            id: 'form-guide',
            icon: '📝',
            name: language === 'hi' ? 'Form Bharne Ka Guide' : 'Form Filling Guide',
            desc: language === 'hi' ? 'Step-by-step guide — SSC, Railway, Banking — galat form mat bharo!' : 'Step-by-step guide for SSC, Railway, Banking — avoid form mistakes!',
            tags: ['SSC', 'Railway', 'Banking'],
        },
    ];

    return (
        <div style={{ paddingBottom: 80 }}>
            <div style={{ background: 'linear-gradient(135deg, #E65100, #FF8F00, #FFB300)', padding: '30px 0', color: 'white' }}>
                <div className="container">
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'white', marginBottom: 6 }}>
                        🔧 {language === 'hi' ? 'फॉर्म सहायता टूल्स' : 'Form Help Tools'}
                    </h1>
                    <p style={{ opacity: 0.9 }}>
                        {language === 'hi' ? 'सरकारी फॉर्म भरने में हर कदम पर मदद — Photo, Signature, Documents, Age, Salary' : 'Help at every step of filling government forms — Photo, Signature, Documents, Age, Salary'}
                    </p>
                </div>
            </div>

            <div className="container" style={{ paddingTop: 30 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
                    {TOOLS.map(tool => (
                        <div key={tool.id} className="card" style={{ cursor: 'pointer' }}>
                            <div className="card-body">
                                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                                    <span style={{ fontSize: '2.2rem' }}>{tool.icon}</span>
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: 4 }}>{tool.name}</h3>
                                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 10 }}>{tool.desc}</p>
                                        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                                            {tool.tags.map(t => (
                                                <span key={t} style={{ padding: '2px 8px', borderRadius: 99, fontSize: '0.68rem', background: 'rgba(230,81,0,0.06)', color: '#E65100', fontWeight: 500 }}>{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Photo Resizer Tool (Inline) */}
                <div className="card" style={{ marginTop: 40 }}>
                    <div className="card-body" style={{ padding: 30 }}>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: 16 }}>
                            📸 {language === 'hi' ? 'Photo Resizer (Free Tool)' : 'Photo Resizer (Free Tool)'}
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                            <div>
                                <div style={{ border: '2px dashed var(--border)', borderRadius: 'var(--radius-lg)', padding: 40, textAlign: 'center', background: 'var(--bg-primary)' }}>
                                    <Upload size={32} style={{ color: 'var(--text-muted)', marginBottom: 10 }} />
                                    <p style={{ fontWeight: 600 }}>{language === 'hi' ? 'Photo अपलोड करें' : 'Upload Photo'}</p>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>JPG, PNG — Max 5MB</p>
                                    <button className="btn btn-primary" style={{ marginTop: 12 }}>
                                        <Upload size={14} /> {language === 'hi' ? 'फ़ाइल चुनें' : 'Choose File'}
                                    </button>
                                </div>
                            </div>
                            <div>
                                <h4 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 12 }}>{language === 'hi' ? 'Settings' : 'Settings'}</h4>
                                <div style={{ marginBottom: 12 }}>
                                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>Form Type</label>
                                    <select className="input">
                                        <option>SSC (3.5 x 4.5 cm, 20-50KB)</option>
                                        <option>Railway (3.5 x 4.5 cm, 20-50KB)</option>
                                        <option>IBPS Banking (4.5 x 3.5 cm, 20-50KB)</option>
                                        <option>UPSC (Passport size)</option>
                                        <option>Custom Size</option>
                                    </select>
                                </div>
                                <div style={{ marginBottom: 12 }}>
                                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>Quality</label>
                                    <select className="input">
                                        <option>Optimal (Balanced)</option>
                                        <option>High Quality</option>
                                        <option>Minimum Size</option>
                                    </select>
                                </div>
                                <button className="btn btn-secondary" style={{ width: '100%' }}>
                                    <Crop size={14} /> {language === 'hi' ? 'Resize करें' : 'Resize Photo'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @media (max-width: 768px) {
          div[style*="repeat(2, 1fr)"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}
