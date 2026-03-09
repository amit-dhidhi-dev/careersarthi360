'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { Mail, Lock, User, Phone, Eye, EyeOff, ArrowRight, Chrome } from 'lucide-react';

export default function LoginPage() {
    const { language, setUser } = useStore();
    const [mode, setMode] = useState('login');
    const [showPassword, setShowPassword] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
    const [loading, setLoading] = useState(false);

    const [error, setError] = useState('');
    const { signIn } = require('next-auth/react');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (mode === 'login') {
                const res = await signIn('credentials', {
                    email: form.email,
                    password: form.password,
                    redirect: false,
                });

                if (res?.error) {
                    setError(language === 'hi' ? 'ईमेल या पासवर्ड गलत है' : 'Invalid email or password');
                } else {
                    window.location.href = '/dashboard';
                }
            } else {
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
            }
        } catch (err) {
            setError(language === 'hi' ? 'सर्वर एरर, कृपया बाद में प्रयास करें' : 'Server error, please try again later');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        signIn('google', { callbackUrl: '/dashboard' });
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                {/* Left Panel */}
                <div className="auth-hero">
                    <div className="auth-hero-content">
                        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'white', marginBottom: 16 }}>
                            {language === 'hi' ? '🚀 करियर की नई शुरुआत' : '🚀 Start Your Career Journey'}
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, opacity: 0.9 }}>
                            {[
                                language === 'hi' ? '✅ AI-powered करियर गाइडेंस' : '✅ AI-powered career guidance',
                                language === 'hi' ? '✅ पर्सनलाइज्ड जॉब अलर्ट्स' : '✅ Personalized job alerts',
                                language === 'hi' ? '✅ बुकमार्क और ट्रैकिंग' : '✅ Bookmarks & application tracking',
                                language === 'hi' ? '✅ 100% फ्री — कोई चार्ज नहीं' : '✅ 100% Free — no charges',
                            ].map((f, i) => <span key={i} style={{ fontSize: '0.95rem' }}>{f}</span>)}
                        </div>
                    </div>
                </div>

                {/* Right Panel — Form */}
                <div className="auth-form-panel">
                    <div className="auth-form-container">
                        <div style={{ textAlign: 'center', marginBottom: 24 }}>
                            <Link href="/" style={{ textDecoration: 'none' }}>
                                <span style={{ fontSize: '1.5rem' }}>🚀</span>
                                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 800, color: 'var(--primary)', marginLeft: 6 }}>CareerSarthi<span style={{ color: 'var(--secondary)' }}>360</span></span>
                            </Link>
                        </div>

                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', textAlign: 'center', marginBottom: 8 }}>
                            {mode === 'login'
                                ? (language === 'hi' ? 'लॉगिन करें' : 'Welcome Back')
                                : (language === 'hi' ? 'अकाउंट बनाएं' : 'Create Account')
                            }
                        </h3>
                        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 24 }}>
                            {mode === 'login'
                                ? (language === 'hi' ? 'अपना ईमेल और पासवर्ड डालें' : 'Enter your email and password')
                                : (language === 'hi' ? 'फ्री अकाउंट बनाएं — 2 मिनट में' : 'Create your free account in 2 minutes')
                            }
                        </p>

                        {/* Google Login */}
                        <button onClick={handleGoogleLogin} className="btn btn-outline" style={{ width: '100%', marginBottom: 16, padding: '12px', gap: 10 }}>
                            <Chrome size={18} /> {language === 'hi' ? 'Google से लॉगिन' : 'Continue with Google'}
                        </button>

                        {error && (
                            <div style={{ padding: '10px', borderRadius: '8px', background: '#ffebee', color: '#d32f2f', fontSize: '0.85rem', marginBottom: 16, border: '1px solid #ffcdd2', textAlign: 'center' }}>
                                {error}
                            </div>
                        )}

                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{language === 'hi' ? 'या' : 'or'}</span>
                            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                        </div>

                        <form onSubmit={handleSubmit}>
                            {mode === 'register' && (
                                <div style={{ marginBottom: 14 }}>
                                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>{language === 'hi' ? 'पूरा नाम' : 'Full Name'}</label>
                                    <div style={{ position: 'relative' }}>
                                        <User size={16} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--text-muted)' }} />
                                        <input className="input" style={{ paddingLeft: 36 }} placeholder="Rahul Kumar" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                                    </div>
                                </div>
                            )}

                            <div style={{ marginBottom: 14 }}>
                                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>Email</label>
                                <div style={{ position: 'relative' }}>
                                    <Mail size={16} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--text-muted)' }} />
                                    <input className="input" type="email" style={{ paddingLeft: 36 }} placeholder="email@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
                                </div>
                            </div>

                            {mode === 'register' && (
                                <div style={{ marginBottom: 14 }}>
                                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>{language === 'hi' ? 'मोबाइल नंबर' : 'Mobile Number'}</label>
                                    <div style={{ position: 'relative' }}>
                                        <Phone size={16} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--text-muted)' }} />
                                        <input className="input" type="tel" style={{ paddingLeft: 36 }} placeholder="+91 9876543210" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                                    </div>
                                </div>
                            )}

                            <div style={{ marginBottom: 20 }}>
                                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>{language === 'hi' ? 'पासवर्ड' : 'Password'}</label>
                                <div style={{ position: 'relative' }}>
                                    <Lock size={16} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--text-muted)' }} />
                                    <input className="input" type={showPassword ? 'text' : 'password'} style={{ paddingLeft: 36, paddingRight: 40 }} placeholder="••••••••" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: 12, top: 10, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>
                                {loading ? (
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                        <span style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite', display: 'inline-block' }} />
                                        {language === 'hi' ? 'प्रतीक्षा करें...' : 'Please wait...'}
                                    </span>
                                ) : (
                                    <>
                                        {mode === 'login' ? (language === 'hi' ? 'लॉगिन करें' : 'Login') : (language === 'hi' ? 'अकाउंट बनाएं' : 'Create Account')}
                                        <ArrowRight size={18} />
                                    </>
                                )}
                            </button>
                        </form>

                        <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                            {mode === 'login'
                                ? (language === 'hi' ? 'अकाउंट नहीं है? ' : 'Don\'t have an account? ')
                                : (language === 'hi' ? 'पहले से अकाउंट है? ' : 'Already have an account? ')
                            }
                            <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>
                                {mode === 'login' ? (language === 'hi' ? 'रजिस्टर करें' : 'Register') : (language === 'hi' ? 'लॉगिन करें' : 'Login')}
                            </button>
                        </p>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .auth-page { display: flex; justify-content: center; align-items: center; min-height: calc(100vh - 200px); padding: 40px 20px; }
        .auth-container { display: grid; grid-template-columns: 1fr 1fr; max-width: 900px; width: 100%; border-radius: var(--radius-xl); overflow: hidden; box-shadow: var(--shadow-xl); border: 1px solid var(--border-light); }
        .auth-hero { background: linear-gradient(135deg, var(--primary), #283593, var(--primary-light)); color: white; padding: 50px 40px; display: flex; align-items: center; }
        .auth-form-panel { background: var(--bg-white); padding: 40px; display: flex; align-items: center; }
        .auth-form-container { width: 100%; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 768px) {
          .auth-container { grid-template-columns: 1fr; }
          .auth-hero { display: none; }
          .auth-form-panel { padding: 30px 20px; }
        }
      `}</style>
        </div>
    );
}
