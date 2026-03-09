'use client';
import { useState } from 'react';
import { useStore } from '@/lib/store';
import { Calculator, Calendar, ArrowRight, RefreshCw } from 'lucide-react';

export default function AgeCalculatorPage() {
    const { language } = useStore();
    const [dob, setDob] = useState('');
    const [asOf, setAsOf] = useState(new Date().toISOString().split('T')[0]);
    const [result, setResult] = useState(null);

    const calculateAge = () => {
        if (!dob) return;
        const birthDate = new Date(dob);
        const ageAtDate = new Date(asOf);

        let years = ageAtDate.getFullYear() - birthDate.getFullYear();
        let months = ageAtDate.getMonth() - birthDate.getMonth();
        let days = ageAtDate.getDate() - birthDate.getDate();

        if (days < 0) {
            months--;
            const lastMonth = new Date(ageAtDate.getFullYear(), ageAtDate.getMonth(), 0);
            days += lastMonth.getDate();
        }
        if (months < 0) {
            years--;
            months += 12;
        }

        setResult({ years, months, days });
    };

    return (
        <div style={{ paddingBottom: 80 }}>
            <div style={{ background: 'linear-gradient(135deg, var(--secondary-dark), var(--secondary))', padding: '40px 0', color: 'white', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'white', marginBottom: 8 }}>
                        📅 {language === 'hi' ? 'आयु कैलकुलेटर' : 'Age Calculator'}
                    </h1>
                    <p style={{ opacity: 0.85 }}>
                        {language === 'hi' ? 'सरकारी नौकरियों के लिए अपनी सटीक आयु जानें' : 'Find your exact age for government job eligibility'}
                    </p>
                </div>
            </div>

            <div className="container" style={{ maxWidth: 600, padding: '40px 20px' }}>
                <div className="card"><div className="card-body" style={{ padding: 30 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20 }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>
                                {language === 'hi' ? 'जन्म तिथि' : 'Date of Birth'}
                            </label>
                            <input type="date" className="input" value={dob} onChange={e => setDob(e.target.value)} />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>
                                {language === 'hi' ? 'इस तिथि तक आयु' : 'Age as of Date'}
                            </label>
                            <input type="date" className="input" value={asOf} onChange={e => setAsOf(e.target.value)} />
                        </div>
                        <button className="btn btn-secondary btn-lg" style={{ width: '100%', marginTop: 10 }} onClick={calculateAge}>
                            {language === 'hi' ? 'गणना करें' : 'Calculate Age'} <ArrowRight size={18} />
                        </button>
                    </div>

                    {result && (
                        <div style={{ marginTop: 30, padding: 25, background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-light)' }}>
                            <h4 style={{ color: 'var(--text-secondary)', marginBottom: 15, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                {language === 'hi' ? 'आपकी आयु है' : 'Your Age is'}
                            </h4>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: 20 }}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--secondary)' }}>{result.years}</div>
                                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>{language === 'hi' ? 'वर्ष' : 'Years'}</div>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--secondary)' }}>{result.months}</div>
                                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>{language === 'hi' ? 'महीने' : 'Months'}</div>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--secondary)' }}>{result.days}</div>
                                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>{language === 'hi' ? 'दिन' : 'Days'}</div>
                                </div>
                            </div>
                            <button className="btn btn-link" style={{ marginTop: 20 }} onClick={() => { setDob(''); setResult(null); }}>
                                <RefreshCw size={14} /> {language === 'hi' ? 'रीसेट करें' : 'Reset'}
                            </button>
                        </div>
                    )}
                </div></div>

                <div className="card" style={{ marginTop: 24 }}><div className="card-body">
                    <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>💡 Tip</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {language === 'hi'
                            ? 'ज्यादातर सरकारी परीक्षाओं (जैसे SSC, UPSC) के लिए आयु की गणना अधिसूचना में दी गई "cut-off date" के अनुसार की जाती है।'
                            : 'Most government exams (like SSC, UPSC) calculate eligibility based on a specific "cut-off date" mentioned in the notification.'}
                    </p>
                </div></div>
            </div>
        </div>
    );
}
