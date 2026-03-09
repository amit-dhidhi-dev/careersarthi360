'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { User, Mail, Phone, Lock, ArrowRight, ArrowLeft, GraduationCap, MapPin, CheckCircle2, Chrome } from 'lucide-react';

const STEPS = [
    { id: 1, title: 'उद्देश्य', titleEn: 'Objective' },
    { id: 2, title: 'प्रोफाइल', titleEn: 'Profile' },
    { id: 3, title: 'एग्जाम/जॉब', titleEn: 'Interests' },
];

export default function RegisterPage() {
    const { language, setUser } = useStore();
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({
        name: '', email: '', phone: '', password: '',
        education: '', state: '',
        interests: [], // ['SSC', 'Banking']
        jobPreference: 'both' // govt, private, both
    });
    const [loading, setLoading] = useState(false);

    const toggleInterest = (interest) => {
        setForm(prev => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter(i => i !== interest)
                : [...prev.interests, interest]
        }));
    };

    const handleNext = () => setStep(s => s + 1);
    const handlePrev = () => setStep(s => s - 1);

    const [error, setError] = useState('');
    const { signIn } = require('next-auth/react');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || (language === 'hi' ? 'रजिस्ट्रेशन फेल हो गया' : 'Registration failed'));
            } else {
                // Automatically login after register
                await signIn('credentials', {
                    email: form.email,
                    password: form.password,
                    callbackUrl: '/dashboard',
                });
            }
        } catch (err) {
            setError(language === 'hi' ? 'सर्वर एरर, कृपया बाद में प्रयास करें' : 'Server error, please try again later');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                {/* Left Panel */}
                <div className="auth-hero gradient-hero">
                    <div className="auth-hero-content">
                        <h2 style={{ color: 'white', marginBottom: 20 }}>CareerSarthi360</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                            <div style={{ display: 'flex', gap: 12 }}>
                                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <CheckCircle2 size={24} />
                                </div>
                                <p style={{ fontSize: '0.95rem', opacity: 0.9 }}>
                                    {language === 'hi' ? 'सभी सरकारी और प्राइवेट नौकरियों का एक ही अड्डा' : 'One stop for all Government and Private jobs'}
                                </p>
                            </div>
                            <div style={{ display: 'flex', gap: 12 }}>
                                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <CheckCircle2 size={24} />
                                </div>
                                <p style={{ fontSize: '0.95rem', opacity: 0.9 }}>
                                    {language === 'hi' ? 'AI-powered करियर गाइडेंस जो आपको सही रास्ता दिखाए' : 'AI-powered career guidance to show you the right path'}
                                </p>
                            </div>
                        </div>

                        {/* Step Progress */}
                        <div style={{ marginTop: 60 }}>
                            {STEPS.map((s, i) => (
                                <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, opacity: step >= s.id ? 1 : 0.4 }}>
                                    <div style={{ width: 28, height: 28, borderRadius: '50%', border: '2px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700 }}>
                                        {step > s.id ? <CheckCircle2 size={16} /> : s.id}
                                    </div>
                                    <span style={{ fontWeight: step === s.id ? 700 : 400 }}>{language === 'hi' ? s.title : s.titleEn}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Panel */}
                <div className="auth-form-panel">
                    <div className="auth-form-container">
                        <h3 style={{ textAlign: 'center', marginBottom: 12 }}>
                            {language === 'hi' ? 'नया अकाउंट बनाएं' : 'Create New Account'}
                        </h3>

                        {error && (
                            <div style={{ padding: '10px', borderRadius: '8px', background: '#ffebee', color: '#d32f2f', fontSize: '0.85rem', marginBottom: 16, border: '1px solid #ffcdd2', textAlign: 'center' }}>
                                {error}
                            </div>
                        )}

                        {/* Step 1: Basic Info */}
                        {step === 1 && (
                            <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
                                <div style={{ marginBottom: 16 }}>
                                    <label className="label">{language === 'hi' ? 'पूरा नाम' : 'Full Name'}</label>
                                    <div style={{ position: 'relative' }}>
                                        <User size={18} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                        <input className="input" style={{ paddingLeft: 40 }} placeholder="Rahul Kumar" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                                    </div>
                                </div>
                                <div style={{ marginBottom: 16 }}>
                                    <label className="label">{language === 'hi' ? 'ईमेल' : 'Email'}</label>
                                    <div style={{ position: 'relative' }}>
                                        <Mail size={18} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                        <input className="input" style={{ paddingLeft: 40 }} type="email" placeholder="rahul@example.com" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                                    </div>
                                </div>
                                <div style={{ marginBottom: 16 }}>
                                    <label className="label">{language === 'hi' ? 'पासवर्ड' : 'Password'}</label>
                                    <div style={{ position: 'relative' }}>
                                        <Lock size={18} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                        <input className="input" style={{ paddingLeft: 40 }} type="password" placeholder="••••••••" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 10 }}>
                                    {language === 'hi' ? 'आगे बढ़ें' : 'Next Step'} <ArrowRight size={18} />
                                </button>
                            </form>
                        )}

                        {/* Step 2: Education & Location */}
                        {step === 2 && (
                            <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
                                <div style={{ marginBottom: 16 }}>
                                    <label className="label">{language === 'hi' ? 'शिक्षा' : 'Education'}</label>
                                    <div style={{ position: 'relative' }}>
                                        <GraduationCap size={18} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                        <select className="input" style={{ paddingLeft: 40 }} required value={form.education} onChange={e => setForm({ ...form, education: e.target.value })}>
                                            <option value="">{language === 'hi' ? 'अपनी शिक्षा चुनें' : 'Select Education'}</option>
                                            <option value="10th">10th Pass</option>
                                            <option value="12th">12th Pass</option>
                                            <option value="Graduation">Graduation</option>
                                            <option value="Post-Graduation">Post Graduation</option>
                                        </select>
                                    </div>
                                </div>
                                <div style={{ marginBottom: 16 }}>
                                    <label className="label">{language === 'hi' ? 'राज्य' : 'State'}</label>
                                    <div style={{ position: 'relative' }}>
                                        <MapPin size={18} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                        <select className="input" style={{ paddingLeft: 40 }} required value={form.state} onChange={e => setForm({ ...form, state: e.target.value })}>
                                            <option value="">{language === 'hi' ? 'अपना राज्य चुनें' : 'Select State'}</option>
                                            <option value="Uttar Pradesh">Uttar Pradesh</option>
                                            <option value="Delhi">Delhi</option>
                                            <option value="Bihar">Bihar</option>
                                            <option value="Madhya Pradesh">Madhya Pradesh</option>
                                            <option value="Rajasthan">Rajasthan</option>
                                        </select>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                                    <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={handlePrev}>
                                        <ArrowLeft size={18} /> {language === 'hi' ? 'पीछे' : 'Back'}
                                    </button>
                                    <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                                        {language === 'hi' ? 'आगे बढ़ें' : 'Next Step'} <ArrowRight size={18} />
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* Step 3: Interests */}
                        {step === 3 && (
                            <form onSubmit={handleSubmit}>
                                <label className="label" style={{ marginBottom: 12, display: 'block' }}>
                                    {language === 'hi' ? 'आप किन परीक्षाओं में रुचि रखते हैं?' : 'Which exams are you interested in?'}
                                </label>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
                                    {['SSC CGL', 'UPSC', 'IBPS PO', 'Railway NTPC', 'SSC CHSL', 'State PSC', 'Navy', 'Army'].map(exam => (
                                        <button
                                            key={exam}
                                            type="button"
                                            className={`chip ${form.interests.includes(exam) ? 'active' : ''}`}
                                            onClick={() => toggleInterest(exam)}
                                        >
                                            {exam}
                                        </button>
                                    ))}
                                </div>

                                <label className="label" style={{ marginBottom: 12, display: 'block' }}>
                                    {language === 'hi' ? 'जॉब प्राथमिकता' : 'Job Preference'}
                                </label>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 24 }}>
                                    {[
                                        { id: 'govt', label: language === 'hi' ? 'सिर्फ सरकारी' : 'Govt Only' },
                                        { id: 'private', label: language === 'hi' ? 'सिर्फ प्राइवेट' : 'Private Only' },
                                        { id: 'both', label: language === 'hi' ? 'दोनों' : 'Both' },
                                    ].map(opt => (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            className={`chip ${form.jobPreference === opt.id ? 'active' : ''}`}
                                            style={{ padding: '10px 4px', fontSize: '0.8rem' }}
                                            onClick={() => setForm({ ...form, jobPreference: opt.id })}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>

                                <div style={{ display: 'flex', gap: 12 }}>
                                    <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={handlePrev}>
                                        <ArrowLeft size={18} /> {language === 'hi' ? 'पीछे' : 'Back'}
                                    </button>
                                    <button type="submit" className="btn btn-primary btn-lg" style={{ flex: 2 }} disabled={loading}>
                                        {loading ? (
                                            <span className="flex-center gap-2">
                                                <span className="spinner-sm" /> {language === 'hi' ? 'अकाउंट बन रहा है...' : 'Creating...'}
                                            </span>
                                        ) : (
                                            <>
                                                {language === 'hi' ? 'अकाउंट बनाएं' : 'Finish & Join'}
                                                <CheckCircle2 size={18} />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}

                        <p style={{ textAlign: 'center', marginTop: 24, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            {language === 'hi' ? 'पहले से अकाउंट है?' : 'Already have an account?'} <Link href="/login" style={{ color: 'var(--primary)', fontWeight: 700 }}>{language === 'hi' ? 'लॉगिन करें' : 'Login'}</Link>
                        </p>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: #f0f2f5;
        }
        .auth-container {
          width: 100%;
          max-width: 1000px;
          background: white;
          border-radius: 20px;
          display: grid;
          grid-template-columns: 380px 1fr;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0,0,0,0.1);
          min-height: 600px;
        }
        .auth-hero {
          padding: 50px 40px;
          color: white;
          display: flex;
          flex-direction: column;
        }
        .auth-form-panel {
          padding: 50px 60px;
          display: flex;
          align-items: center;
        }
        .auth-form-container {
          width: 100%;
          max-width: 440px;
          margin: 0 auto;
        }
        .label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 6px;
          display: block;
        }
        .spinner-sm {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        
        @media (max-width: 900px) {
          .auth-container { grid-template-columns: 1fr; }
          .auth-hero { display: none; }
          .auth-form-panel { padding: 40px 20px; }
        }
      `}</style>
        </div>
    );
}
