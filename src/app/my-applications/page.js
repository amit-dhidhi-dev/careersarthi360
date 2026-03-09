'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { FileText, Clock, ChevronRight, CheckCircle2, AlertCircle, Search, Filter } from 'lucide-react';

const MOCK_APPS = [
    {
        id: 1,
        title: 'SSC CGL 2025 - Assistant Audit Officer',
        department: 'CAG of India',
        status: 'application_submitted',
        date: 'Oct 12, 2025',
        regNo: '2025-CGL-098234',
        deadline: '25 Oct 2025',
        color: 'var(--primary)'
    },
    {
        id: 2,
        title: 'IBPS PO (Probationary Officer) - 4455 Posts',
        department: 'Institute of Banking Personnel Selection',
        status: 'admit_card_out',
        date: 'Sept 20, 2025',
        regNo: 'IBPS-PO-P998',
        deadline: 'Oct 05, 2025',
        color: 'var(--success)'
    },
    {
        id: 3,
        title: 'Content Writer (Hindi/English)',
        department: 'Digital Media Solutions Pvt Ltd',
        status: 'interview_scheduled',
        date: 'Oct 15, 2025',
        regNo: 'N/A',
        deadline: 'Oct 30, 2025',
        color: 'var(--private-blue)'
    }
];

export default function ApplicationsPage() {
    const { language } = useStore();

    const getStatusBadge = (status) => {
        switch (status) {
            case 'application_submitted':
                return <span className="badge" style={{ background: 'rgba(26, 35, 126, 0.1)', color: 'var(--primary)' }}>{language === 'hi' ? '✅ फॉर्म सबमिट' : 'Form Submitted'}</span>;
            case 'admit_card_out':
                return <span className="badge" style={{ background: 'rgba(46, 125, 50, 0.1)', color: 'var(--success)' }}>{language === 'hi' ? '🎫 एडमिट कार्ड जारी' : 'Admit Card Out'}</span>;
            case 'interview_scheduled':
                return <span className="badge" style={{ background: 'rgba(21, 101, 192, 0.1)', color: 'var(--private-blue)' }}>{language === 'hi' ? '🤝 इंटरव्यू शेड्यूल्ड' : 'Interview Scheduled'}</span>;
            default:
                return <span className="badge">{status}</span>;
        }
    };

    return (
        <div className="container" style={{ padding: '40px 20px 100px' }}>
            <div className="flex-between" style={{ marginBottom: 30 }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', marginBottom: 8 }}>{language === 'hi' ? 'मेरे आवेदन' : 'My Applications'}</h1>
                    <p style={{ color: 'var(--text-muted)' }}>{language === 'hi' ? 'अपने सभी सक्रिय जॉब आवेदनों को ट्रैक करें' : 'Track all your active job applications here'}</p>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                        <input className="input" style={{ width: 240, paddingLeft: 40 }} placeholder={language === 'hi' ? 'खोजें...' : 'Search...'} />
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {MOCK_APPS.length > 0 ? (
                    MOCK_APPS.map(app => (
                        <div key={app.id} className="card app-card" style={{ borderLeft: `5px solid ${app.color}` }}>
                            <div className="card-body">
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 20 }}>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                                            {getStatusBadge(app.status)}
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Applied: {app.date}</span>
                                        </div>
                                        <h3 style={{ fontSize: '1.2rem', marginBottom: 4 }}>{app.title}</h3>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 12 }}>{app.department}</p>

                                        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                                            <div>
                                                <span className="profile-mini-label">Registration No</span>
                                                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{app.regNo}</div>
                                            </div>
                                            <div>
                                                <span className="profile-mini-label">Exam Date / Status</span>
                                                <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--secondary)' }}>Available Soon</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, justifyContent: 'center' }}>
                                        <button className="btn btn-primary btn-sm">
                                            {language === 'hi' ? 'विवरण देखें' : 'View Details'} <ChevronRight size={14} />
                                        </button>
                                        <button className="btn btn-outline btn-sm">
                                            {language === 'hi' ? 'एडमिट कार्ड' : 'Admit Card'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="card" style={{ padding: 60, textAlign: 'center' }}>
                        <FileText size={48} color="var(--border)" style={{ marginBottom: 16, margin: '0 auto' }} />
                        <h3>{language === 'hi' ? 'कोई आवेदन नहीं मिला' : 'No applications found'}</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>{language === 'hi' ? 'आपने अभी तक किसी नौकरी के लिए आवेदन नहीं किया है।' : 'You haven\'t applied for any jobs yet.'}</p>
                        <Link href="/govt-jobs" className="btn btn-primary">{language === 'hi' ? 'नौकरियां खोजें' : 'Find Jobs'}</Link>
                    </div>
                )}
            </div>

            <style jsx>{`
        .app-card {
          transition: 0.2s;
        }
        .app-card:hover {
          transform: translateX(5px);
        }
        .profile-mini-label {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 700;
          display: block;
          margin-bottom: 2px;
        }
      `}</style>
        </div>
    );
}
