'use client';
import { useState } from 'react';
import { useStore } from '@/lib/store';
import { INDIAN_STATES } from '@/lib/data';
import { ArrowRight, ArrowLeft, CheckCircle2, Target, TrendingUp, Sparkles, BookOpen, Briefcase } from 'lucide-react';

export default function CareerGuidePage() {
    const { language } = useStore();
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({
        education: '', stream: '', age: '', state: '', salaryExpected: '', jobType: 'both', interests: '', skills: '', status: ''
    });
    const [results, setResults] = useState(null);
    const [summary, setSummary] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async () => {
        setStep(3);
        setIsLoading(true);
        try {
            const res = await fetch('/api/career-match', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    education: form.education,
                    skills: form.interests.split(',').map(s => s.trim()),
                    interests: form.interests,
                    age: parseInt(form.age)
                })
            });
            const data = await res.json();
            setResults(data.matches);
            setSummary(data.summary);
        } catch (err) {
            console.error("Match error:", err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ paddingBottom: 80 }}>
            <div style={{ background: 'linear-gradient(135deg, #1A237E, #283593, #3949AB)', padding: '40px 0', color: 'white', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'white', marginBottom: 8 }}>
                        🤖 {language === 'hi' ? 'अपना करियर पथ ढूंढो' : 'Find Your Career Path'}
                    </h1>
                    <p style={{ opacity: 0.85 }}>
                        {language === 'hi' ? 'AI आपकी प्रोफाइल के हिसाब से best जॉब/एग्जाम रिकमेंड करेगा' : 'AI will recommend the best jobs & exams based on your profile'}
                    </p>
                </div>
            </div>

            <div className="container" style={{ maxWidth: 720, padding: '40px 20px' }}>
                {/* Step 1: Profile Input */}
                {step === 1 && (
                    <div className="card"><div className="card-body" style={{ padding: 30 }}>
                        <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 20 }}>
                            📝 Step 1: {language === 'hi' ? 'अपनी जानकारी दें' : 'Tell Us About Yourself'}
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>{language === 'hi' ? 'शिक्षा' : 'Education'}</label>
                                <select className="input" value={form.education} onChange={e => setForm(f => ({ ...f, education: e.target.value }))}>
                                    <option value="">Select</option>
                                    <option value="tenth">10th Pass</option>
                                    <option value="twelfth">12th Pass</option>
                                    <option value="graduation">Graduation</option>
                                    <option value="post_graduation">Post Graduation</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>{language === 'hi' ? 'स्ट्रीम' : 'Stream'}</label>
                                <select className="input" value={form.stream} onChange={e => setForm(f => ({ ...f, stream: e.target.value }))}>
                                    <option value="">Select</option>
                                    <option value="arts">Arts</option>
                                    <option value="science">Science</option>
                                    <option value="commerce">Commerce</option>
                                    <option value="engineering">Engineering</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>{language === 'hi' ? 'उम्र' : 'Age'}</label>
                                <input className="input" type="number" placeholder="e.g. 24" value={form.age} onChange={e => setForm(f => ({ ...f, age: e.target.value }))} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>{language === 'hi' ? 'राज्य' : 'State'}</label>
                                <select className="input" value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value }))}>
                                    <option value="">Select</option>
                                    {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                        </div>
                        <div style={{ marginTop: 16 }}>
                            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>{language === 'hi' ? 'स्किल्स और रुचियां' : 'Skills & Interests'}</label>
                            <input className="input" placeholder={language === 'hi' ? 'e.g. typing, computer, english, finance' : 'e.g. typing, computer, english, finance'} value={form.interests} onChange={e => setForm(f => ({ ...f, interests: e.target.value }))} />
                        </div>
                        <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 24 }} onClick={() => setStep(2)}>
                            {language === 'hi' ? 'आगे बढ़ें' : 'Next'} <ArrowRight size={18} />
                        </button>
                    </div></div>
                )}

                {/* Step 2: Confirm */}
                {step === 2 && (
                    <div className="card"><div className="card-body" style={{ padding: 30 }}>
                        <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 20 }}>
                            🔍 Step 2: {language === 'hi' ? 'जानकारी सही है?' : 'Confirm Your Details'}
                        </h3>
                        <div style={{ background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', padding: 20 }}>
                            {[
                                [language === 'hi' ? 'शिक्षा' : 'Education', form.education || '-'],
                                [language === 'hi' ? 'स्ट्रीम' : 'Stream', form.stream || '-'],
                                [language === 'hi' ? 'उम्र' : 'Age', form.age || '-'],
                                [language === 'hi' ? 'राज्य' : 'State', form.state || '-'],
                            ].map(([l, v]) => (
                                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-light)', fontSize: '0.9rem' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>{l}</span>
                                    <strong>{v}</strong>
                                </div>
                            ))}
                        </div>
                        <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                            <button className="btn btn-outline" onClick={() => setStep(1)}>
                                <ArrowLeft size={16} /> {language === 'hi' ? 'पीछे जाएं' : 'Back'}
                            </button>
                            <button className="btn btn-secondary btn-lg" style={{ flex: 1 }} onClick={handleSubmit}>
                                <Sparkles size={18} /> {language === 'hi' ? 'AI से रिकमेंडेशन पाएं' : 'Get AI Recommendations'}
                            </button>
                        </div>
                    </div></div>
                )}

                {/* Step 3: Loading / Results */}
                {step === 3 && isLoading && (
                    <div style={{ textAlign: 'center', padding: 60 }}>
                        <div style={{ width: 64, height: 64, margin: '0 auto 20px', borderRadius: '50%', border: '4px solid var(--border-light)', borderTopColor: 'var(--primary)', animation: 'spin 1s linear infinite' }} />
                        <h3 style={{ fontFamily: 'var(--font-display)' }}>{language === 'hi' ? '🤖 AI विश्लेषण कर रहा है...' : '🤖 AI is analyzing...'}</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>{language === 'hi' ? 'आपकी प्रोफाइल के लिए best opportunities ढूंढ रहे हैं' : 'Finding best opportunities for your profile'}</p>
                        <style jsx>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                    </div>
                )}

                {step === 3 && !isLoading && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        {/* Govt Recommendations */}
                        <div className="card"><div className="card-body">
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                                <BookOpen size={20} style={{ color: 'var(--success)' }} />
                                {language === 'hi' ? 'सरकारी नौकरी रिकमेंडेशन' : 'Govt Job Recommendations'}
                            </h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 20 }}>{summary}</p>
                            {results?.govt?.length > 0 ? results.govt.map((r, i) => (
                                <div key={i} style={{ padding: 16, background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', marginBottom: 12, borderLeft: `4px solid ${r.matchScore >= 80 ? 'var(--success)' : 'var(--secondary)'}` }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                        <strong style={{ fontSize: '1.05rem' }}>{r.title}</strong>
                                        <span style={{ fontWeight: 700, fontSize: '1.1rem', color: r.matchScore >= 80 ? 'var(--success)' : 'var(--secondary)' }}>{r.matchScore}%</span>
                                    </div>
                                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{r.department} • {r.state || 'All India'}</p>
                                    <p style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 600, marginTop: 8 }}>👉 {language === 'hi' ? 'आवेदन की अंतिम तिथि:' : 'Last Date:'} {new Date(r.applyEndDate).toLocaleDateString()}</p>
                                </div>
                            )) : <p>{language === 'hi' ? 'कोई सरकारी नौकरी नहीं मिली' : 'No matching govt jobs found'}</p>}
                        </div></div>

                        {/* Private Recommendations */}
                        <div className="card"><div className="card-body">
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                                <Briefcase size={20} style={{ color: 'var(--private-blue)' }} />
                                {language === 'hi' ? 'प्राइवेट जॉब रिकमेंडेशन' : 'Private Job Recommendations'}
                            </h3>
                            {results?.private?.length > 0 ? results.private.map((r, i) => (
                                <div key={i} style={{ padding: 16, background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', marginBottom: 12, borderLeft: '4px solid var(--private-blue)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                        <strong style={{ fontSize: '1.05rem' }}>{r.title}</strong>
                                        <span style={{ fontWeight: 700, color: 'var(--private-blue)' }}>{r.matchScore}%</span>
                                    </div>
                                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{r.companyName} • {r.city}</p>
                                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
                                        {r.skillsRequired?.map(s => <span key={s} className="badge" style={{ fontSize: '0.7rem' }} >{s}</span>)}
                                    </div>
                                </div>
                            )) : <p>{language === 'hi' ? 'कोई प्राइवेट नौकरी नहीं मिली' : 'No matching private jobs found'}</p>}
                        </div></div>

                        {/* Career Path */}
                        <div className="card"><div className="card-body">
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 16 }}>🗺️ {language === 'hi' ? 'करियर रोडमैप' : 'Career Roadmap'}</h3>
                            {[
                                { label: language === 'hi' ? '0-6 महीने (अभी)' : '0-6 months (Now)', text: language === 'hi' ? 'अपनी स्किल्स सुधारें और फॉर्म्स ट्रैक करें' : 'Improve skills and track application deadlines', color: 'var(--success)' },
                                { label: language === 'hi' ? '6-18 महीने' : '6-18 months', text: language === 'hi' ? 'मॉक टेस्ट दें और इंटरव्यू की तैयारी करें' : 'Take mock tests and prepare for interviews', color: 'var(--secondary)' },
                                { label: language === 'hi' ? '2-3 साल' : '2-3 years', text: language === 'hi' ? 'जॉब लगने के बाद करियर में उन्नति करें' : 'Advance in your career after securing a position', color: 'var(--primary)' },
                            ].map((p, i) => (
                                <div key={i} style={{ display: 'flex', gap: 14, marginBottom: 16, alignItems: 'flex-start' }}>
                                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: p.color, marginTop: 4, flexShrink: 0 }} />
                                    <div>
                                        <strong style={{ fontSize: '0.9rem' }}>{p.label}</strong>
                                        <p className="hindi-text" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: 4 }}>{p.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div></div>

                        <button className="btn btn-primary btn-lg" onClick={() => { setStep(1); setResults(null); }} style={{ width: '100%' }}>
                            🔄 {language === 'hi' ? 'फिर से करें' : 'Try Again'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
