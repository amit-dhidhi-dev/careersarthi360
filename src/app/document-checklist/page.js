'use client';
import { useState } from 'react';
import { useStore } from '@/lib/store';
import { FileText, CheckSquare, Square, Download, Printer, Info, AlertCircle } from 'lucide-react';

const DOCUMENT_CATEGORIES = [
    {
        name: 'Identity & Address',
        docs: [
            { id: 'aadhaar', name: 'Aadhaar Card (Linked with Phone)', required: true },
            { id: 'pan', name: 'PAN Card', required: false },
            { id: 'voter', name: 'Voter ID Card', required: false },
            { id: 'domicile', name: 'Domicile Certificate (PRC/Sthai Niwas)', required: true },
        ]
    },
    {
        name: 'Educational Certificates',
        docs: [
            { id: '10th', name: '10th Class Marksheet & Certificate', required: true },
            { id: '12th', name: '12th Class Marksheet & Certificate', required: true },
            { id: 'grad', name: 'Graduation Degree & Year-wise Marksheets', required: false },
            { id: 'pg', name: 'Post Graduation Degree (if applicable)', required: false },
            { id: 'tech', name: 'Technical Diploma/ITI (if applicable)', required: false },
        ]
    },
    {
        name: 'Category & Special',
        docs: [
            { id: 'caste', name: 'Caste Certificate (OBC/SC/ST)', required: false },
            { id: 'ews', name: 'EWS Income Certificate (Recent)', required: false },
            { id: 'pwd', name: 'Disability Certificate (PwD)', required: false },
            { id: 'esm', name: 'Ex-Serviceman Discharge Book', required: false },
        ]
    },
    {
        name: 'Misc / Forms',
        docs: [
            { id: 'photo', name: 'Recent Passport Size Photos (White BG)', required: true },
            { id: 'sig', name: 'Scanned Signature (Blue/Black Ink)', required: true },
            { id: 'noc', name: 'NOC (for employed candidates)', required: false },
        ]
    }
];

export default function DocumentChecklistPage() {
    const { language } = useStore();
    const [checked, setChecked] = useState([]);

    const toggle = (id) => {
        setChecked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const totalDocs = DOCUMENT_CATEGORIES.reduce((acc, cat) => acc + cat.docs.length, 0);
    const progress = Math.round((checked.length / totalDocs) * 100);

    return (
        <div style={{ paddingBottom: 80 }}>
            <div style={{ background: 'linear-gradient(135deg, #00796B, #009688)', padding: '40px 0', color: 'white', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'white', marginBottom: 8 }}>
                        📑 {language === 'hi' ? 'दस्तावेज़ चेकलिस्ट' : 'Document Checklist'}
                    </h1>
                    <p style={{ opacity: 0.85 }}>
                        {language === 'hi' ? 'सरकारी फॉर्म के लिए जरूरी दस्तावेजों की सूची' : 'Master list of essential documents for government job applications'}
                    </p>
                </div>
            </div>

            <div className="container" style={{ maxWidth: 900, padding: '40px 20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 30 }}>
                    <div className="flex-col" style={{ gap: 24 }}>
                        {DOCUMENT_CATEGORIES.map((cat, i) => (
                            <div key={i} className="card"><div className="card-body">
                                <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 16, color: 'var(--primary)', borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>{cat.name}</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                    {cat.docs.map(doc => (
                                        <div key={doc.id} onClick={() => toggle(doc.id)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 12px', borderRadius: 8, cursor: 'pointer', background: checked.includes(doc.id) ? 'rgba(0, 150, 136, 0.05)' : 'transparent', border: `1px solid ${checked.includes(doc.id) ? 'var(--success)' : 'transparent'}`, transition: '0.2s' }}>
                                            {checked.includes(doc.id) ? <CheckSquare size={20} color="var(--success)" /> : <Square size={20} color="var(--text-muted)" />}
                                            <div style={{ flex: 1 }}>
                                                <div style={{ fontSize: '0.95rem', fontWeight: 500, textDecoration: checked.includes(doc.id) ? 'line-through' : 'none', color: checked.includes(doc.id) ? 'var(--text-muted)' : 'inherit' }}>{doc.name}</div>
                                                {doc.required && <span style={{ fontSize: '0.7rem', color: 'var(--danger)', fontWeight: 700, textTransform: 'uppercase' }}>Required</span>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div></div>
                        ))}
                    </div>

                    <aside>
                        <div className="card" style={{ position: 'sticky', top: 100 }}><div className="card-body">
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 16, textAlign: 'center' }}>📈 Progress</h3>

                            <div style={{ height: 12, background: 'var(--bg-secondary)', borderRadius: 10, marginBottom: 10, overflow: 'hidden' }}>
                                <div style={{ height: '100%', width: `${progress}%`, background: 'var(--success)', transition: '1s cubic-bezier(0.17, 0.67, 0.83, 0.67)' }} />
                            </div>
                            <div style={{ textAlign: 'center', fontWeight: 700, fontSize: '1.2rem', marginBottom: 20 }}>{progress}% Complete</div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                <button className="btn btn-primary" onClick={() => window.print()}>
                                    <Printer size={16} /> Print Checklist
                                </button>
                                <button className="btn btn-outline" onClick={() => setChecked([])}>
                                    Reset All
                                </button>
                            </div>

                            <div style={{ marginTop: 24, padding: 12, background: 'rgba(255, 193, 7, 0.1)', borderRadius: 8, border: '1px solid #FFC107' }}>
                                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                                    <AlertCircle size={14} color="#FF8F00" />
                                    <strong style={{ fontSize: '0.8rem', color: '#FF8F00' }}>Pro Tip</strong>
                                </div>
                                <p style={{ fontSize: '0.75rem', lineHeight: 1.4, color: '#5D4037' }}>
                                    Always keep high-quality scanned copies (under 500KB) of these documents in your cloud storage for quick application.
                                </p>
                            </div>
                        </div></div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
