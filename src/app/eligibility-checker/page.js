'use client';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useStore } from '@/lib/store';
import { CheckCircle2, XCircle, Info, Search, User, BookOpen, Calendar } from 'lucide-react';

export default function EligibilityCheckerPage() {
    const { language } = useStore();
    const [selectedExam, setSelectedExam] = useState(null);
    const [userProfile, setUserProfile] = useState({
        age: '',
        education: '',
        category: 'general',
        gender: 'male'
    });
    const [search, setSearch] = useState('');

    const { data, isLoading } = useQuery({
        queryKey: ['exams', search],
        queryFn: async () => {
            const res = await fetch(`/api/exams?search=${search}`);
            return res.json();
        }
    });

    const checkEligibility = (exam) => {
        const errors = [];
        const age = parseInt(userProfile.age);

        // Age Check
        if (exam.minAge && age < exam.minAge) errors.push(language === 'hi' ? `न्यूनतम आयु ${exam.minAge} वर्ष होनी चाहिए (आपकी: ${age})` : `Min age required is ${exam.minAge} (Yours: ${age})`);
        if (exam.maxAge && age > exam.maxAge) {
            // Very simple relaxation logic for demo
            let max = exam.maxAge;
            if (userProfile.category === 'obc') max += 3;
            if (userProfile.category === 'sc' || userProfile.category === 'st') max += 5;

            if (age > max) errors.push(language === 'hi' ? `अधिकतम आयु ${max} वर्ष है (आपकी: ${age})` : `Max age allowed is ${max} (Yours: ${age})`);
        }

        // Education Check
        const educationMap = { 'tenth': 10, 'twelfth': 12, 'graduation': 15, 'post_graduation': 17 };
        const examEdVal = educationMap[exam.minEducation] || 0;
        const userEdVal = educationMap[userProfile.education] || 0;

        if (userEdVal < examEdVal) {
            errors.push(language === 'hi' ? `न्यूनतम शिक्षा ${exam.minEducation} होनी चाहिए` : `Min education required is ${exam.minEducation}`);
        }

        return { isEligible: errors.length === 0, errors };
    };

    return (
        <div style={{ paddingBottom: 80 }}>
            <div style={{ background: 'linear-gradient(135deg, #E65100, #F57C00)', padding: '40px 0', color: 'white', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'white', marginBottom: 8 }}>
                        ✅ {language === 'hi' ? 'योग्यता जाँचें' : 'Eligibility Checker'}
                    </h1>
                    <p style={{ opacity: 0.85 }}>
                        {language === 'hi' ? 'पता करें कि क्या आप किसी विशेष परीक्षा के लिए पात्र हैं' : 'Check if you are eligible for specific government exams'}
                    </p>
                </div>
            </div>

            <div className="container" style={{ maxWidth: 1000, padding: '40px 20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
                    {/* User Profile Segment */}
                    <div className="flex-col" style={{ gap: 20 }}>
                        <div className="card"><div className="card-body">
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 20 }}>👤 {language === 'hi' ? 'आपकी जानकारी' : 'Your Details'}</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                <div>
                                    <label className="label">{language === 'hi' ? 'आयु' : 'Age'}</label>
                                    <input type="number" className="input" value={userProfile.age} onChange={e => setUserProfile(p => ({ ...p, age: e.target.value }))} placeholder="e.g. 25" />
                                </div>
                                <div>
                                    <label className="label">{language === 'hi' ? 'श्रेणी' : 'Category'}</label>
                                    <select className="input" value={userProfile.category} onChange={e => setUserProfile(p => ({ ...p, category: e.target.value }))}>
                                        <option value="general">General</option>
                                        <option value="obc">OBC</option>
                                        <option value="sc">SC</option>
                                        <option value="st">ST</option>
                                        <option value="ews">EWS</option>
                                    </select>
                                </div>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label className="label">{language === 'hi' ? 'उच्चतम शिक्षा' : 'Highest Education'}</label>
                                    <select className="input" value={userProfile.education} onChange={e => setUserProfile(p => ({ ...p, education: e.target.value }))}>
                                        <option value="">Select Education</option>
                                        <option value="tenth">10th Pass</option>
                                        <option value="twelfth">12th Pass</option>
                                        <option value="graduation">Graduation</option>
                                        <option value="post_graduation">Post Graduation</option>
                                    </select>
                                </div>
                            </div>
                        </div></div>

                        <div className="card"><div className="card-body">
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 16 }}>🔍 {language === 'hi' ? 'परीक्षा चुनें' : 'Select Exam'}</h3>
                            <div style={{ position: 'relative', marginBottom: 16 }}>
                                <Search size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                <input className="input" style={{ paddingLeft: 36 }} placeholder={language === 'hi' ? 'परीक्षा खोजें...' : 'Search Exam...'} value={search} onChange={e => setSearch(e.target.value)} />
                            </div>
                            <div style={{ maxHeight: 300, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
                                {isLoading ? <p>Loading...</p> : data?.exams?.map(exam => (
                                    <div key={exam.id} onClick={() => setSelectedExam(exam)} style={{ padding: '12px 16px', background: selectedExam?.id === exam.id ? 'var(--primary-light)' : 'var(--bg-primary)', border: `1px solid ${selectedExam?.id === exam.id ? 'var(--primary)' : 'var(--border-light)'}`, borderRadius: 'var(--radius-md)', cursor: 'pointer', transition: '0.2s' }}>
                                        <div style={{ fontWeight: 600 }}>{exam.shortName || exam.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{exam.conductingBody}</div>
                                    </div>
                                ))}
                            </div>
                        </div></div>
                    </div>

                    {/* Eligibility Report */}
                    <div>
                        {selectedExam ? (
                            <div className="card" style={{ height: '100%', border: '2px solid var(--border-light)' }}><div className="card-body" style={{ padding: 30 }}>
                                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                                    <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', marginBottom: 8 }}>{selectedExam.name}</h2>
                                    <div className="badge">{selectedExam.conductingBody}</div>
                                </div>

                                {userProfile.age && userProfile.education ? (
                                    (() => {
                                        const { isEligible, errors } = checkEligibility(selectedExam);
                                        return (
                                            <div style={{ textAlign: 'center' }}>
                                                {isEligible ? (
                                                    <div style={{ padding: 20, background: 'rgba(76, 175, 80, 0.1)', borderRadius: 12, border: '1px solid var(--success)', marginBottom: 24 }}>
                                                        <CheckCircle2 size={48} color="var(--success)" style={{ marginBottom: 16 }} />
                                                        <h3 style={{ color: 'var(--success)' }}>{language === 'hi' ? 'आप पात्र हैं!' : 'You are Eligible!'}</h3>
                                                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>You meet the basic criteria for this exam.</p>
                                                    </div>
                                                ) : (
                                                    <div style={{ padding: 20, background: 'rgba(244, 67, 54, 0.1)', borderRadius: 12, border: '1px solid var(--danger)', marginBottom: 24 }}>
                                                        <XCircle size={48} color="var(--danger)" style={{ marginBottom: 16 }} />
                                                        <h3 style={{ color: 'var(--danger)' }}>{language === 'hi' ? 'आप पात्र नहीं हैं' : 'Not Eligible'}</h3>
                                                        <div style={{ marginTop: 12, textAlign: 'left', display: 'inline-block' }}>
                                                            {errors.map((err, i) => <div key={i} style={{ fontSize: '0.85rem', color: 'var(--danger)', marginBottom: 4 }}>• {err}</div>)}
                                                        </div>
                                                    </div>
                                                )}

                                                <div style={{ textAlign: 'left', marginTop: 30 }}>
                                                    <h4 style={{ marginBottom: 16, borderBottom: '2px solid var(--bg-secondary)', paddingBottom: 8 }}>📋 Criteria Summary</h4>
                                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                                        <div style={{ padding: 12, background: 'var(--bg-primary)', borderRadius: 8 }}>
                                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Age Limit</div>
                                                            <div style={{ fontWeight: 600 }}>{selectedExam.minAge || 'N/A'} - {selectedExam.maxAge || 'N/A'} yrs</div>
                                                        </div>
                                                        <div style={{ padding: 12, background: 'var(--bg-primary)', borderRadius: 8 }}>
                                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Education</div>
                                                            <div style={{ fontWeight: 600 }}>{selectedExam.minEducation}</div>
                                                        </div>
                                                    </div>
                                                    <div style={{ marginTop: 20, fontSize: '0.85rem', color: 'var(--text-secondary)', background: 'var(--bg-secondary)', padding: 12, borderRadius: 8 }}>
                                                        <Info size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                                                        {selectedExam.eligibilitySummary || 'Check official notification for full details.'}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })()
                                ) : (
                                    <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                                        <User size={32} style={{ opacity: 0.3, marginBottom: 12 }} />
                                        <p>{language === 'hi' ? 'कृपया अपनी आयु और शिक्षा ऊपर दर्ज करें' : 'Please enter your age and education to check eligibility'}</p>
                                    </div>
                                )}
                            </div></div>
                        ) : (
                            <div className="card" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)', border: '2px dashed var(--border-light)' }}>
                                <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                                    <BookOpen size={48} style={{ opacity: 0.2, marginBottom: 16 }} />
                                    <h3>{language === 'hi' ? 'परीक्षा चुनें' : 'Select an Exam'}</h3>
                                    <p>{language === 'hi' ? 'रिपोर्ट देखने के लिए बाईं ओर की सूची से चुनें' : 'Select from the list on the left to see the report'}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
