'use client';
import { useState } from 'react';
import { useStore } from '@/lib/store';
import { Calculator, IndianRupee, PieChart, TrendingUp, HelpCircle, Building2, Briefcase, PlusCircle, MinusCircle, CheckCircle } from 'lucide-react';

// 7th CPC base levels
const PAY_LEVELS = [
    { level: 1, basic: 18000 },
    { level: 2, basic: 19900 },
    { level: 3, basic: 21700 },
    { level: 4, basic: 25500 },
    { level: 5, basic: 29200 },
    { level: 6, basic: 35400 },
    { level: 7, basic: 44900 },
    { level: 8, basic: 47600 },
    { level: 9, basic: 53100 },
    { level: 10, basic: 56100 },
];

const CITIES = [
    { name: 'X Class (Metros - Delhi, Mumbai)', hra: 30 },
    { name: 'Y Class (Big Cities - Pune, Jaipur)', hra: 20 },
    { name: 'Z Class (Others)', hra: 10 },
];

export default function SalaryCalculatorPage() {
    const { language } = useStore();

    // State
    const [seventhBasic, setSeventhBasic] = useState(35400);
    const [fitmentFactor, setFitmentFactor] = useState(1.92);
    const [daRate, setDaRate] = useState(0);
    const [cityType, setCityType] = useState(30);
    const [ta, setTa] = useState(3600);
    const [otherAllowances, setOtherAllowances] = useState(0);

    // Derived
    const basicPay = Math.round(seventhBasic * fitmentFactor);
    const da = Math.round((basicPay * daRate) / 100);
    const hra = Math.round((basicPay * cityType) / 100);
    const tda = Math.round(ta + (ta * daRate) / 100);
    const gross = basicPay + da + hra + tda + otherAllowances;

    // Deductions
    const nps = Math.round((basicPay + da) * 0.10);
    const tax = Math.round(gross > 60000 ? (gross - 60000) * 0.10 : 0);
    const cghs = 650;
    const deductions = nps + tax + cghs;
    const net = gross - deductions;

    return (
        <div style={{ paddingBottom: 80, background: 'var(--bg-primary)', minHeight: '100vh' }}>
            {/* Hero Section */}
            <div style={{ background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', padding: '60px 0 80px', color: 'white', textAlign: 'center', clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)' }}>
                <div className="container">
                    <div style={{ background: 'rgba(255,255,255,0.1)', display: 'inline-flex', padding: '8px 16px', borderRadius: '30px', marginBottom: '20px', border: '1px solid rgba(255,255,255,0.2)' }}>
                        <span style={{ fontWeight: 600, color: '#FFD700', display: 'flex', alignItems: 'center', gap: 6 }}><Calculator size={16} /> ✨ {language === 'hi' ? '8वां वेतन आयोग अपडेटेड' : '8th Pay Commission Updated!'}</span>
                    </div>
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'white', marginBottom: 12, fontWeight: 800 }}>
                        {language === 'hi' ? 'सैलरी कैलकुलेटर (8th CPC)' : 'Salary Calculator (8th Pay Commission)'}
                    </h1>
                    <p style={{ opacity: 0.9, fontSize: '1.1rem', maxWidth: 600, margin: '0 auto' }}>
                        {language === 'hi' ? '8वें वेतन आयोग के अनुमानित फिटमेंट फैक्टर के आधार पर अपनी इन-हैंड सैलरी जानें।' : 'Estimate your future take-home salary based on expected 8th Pay Commission rules.'}
                    </p>
                </div>
            </div>

            <div className="container" style={{ maxWidth: 1100, marginTop: '-50px', position: 'relative', zIndex: 10 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 30 }} className="calculator-layout">
                    {/* Left Column - Inputs */}
                    <div className="flex-col" style={{ gap: 24, display: 'flex', flexDirection: 'column' }}>
                        <div className="card shadow-xl" style={{ border: 'none', borderRadius: '16px', overflow: 'hidden' }}>
                            <div style={{ padding: '24px 30px', background: 'white' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, borderBottom: '1px solid var(--border-light)', paddingBottom: 16 }}>
                                    <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, var(--primary), var(--primary-light))', color: 'white', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <Briefcase size={20} />
                                    </div>
                                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', margin: 0 }}>{language === 'hi' ? 'सैलरी पैरामीटर' : 'Salary Parameters'}</h3>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20 }}>

                                    {/* Parameter 1: 7th CPC Basic */}
                                    <div className="input-group">
                                        <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
                                            <span>{language === 'hi' ? 'वर्तमान बेसिक पे (7th CPC)' : 'Current Basic Pay (7th CPC)'}</span>
                                            <span style={{ color: 'var(--primary)' }}>₹{seventhBasic.toLocaleString('en-IN')}</span>
                                        </label>
                                        <div style={{ position: 'relative' }}>
                                            <span style={{ position: 'absolute', left: 16, top: 12, color: 'var(--text-muted)' }}><IndianRupee size={16} /></span>
                                            <input type="number" className="input" style={{ paddingLeft: 40, fontSize: '1.05rem', background: '#F8F9FA' }} value={seventhBasic} onChange={e => setSeventhBasic(parseInt(e.target.value) || 0)} />
                                        </div>
                                    </div>

                                    {/* Parameter 2: Fitment Factor */}
                                    <div className="input-group">
                                        <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
                                            <span>{language === 'hi' ? '8वें CPC फिटमेंट फैक्टर' : '8th CPC Fitment Factor'}</span>
                                            <span style={{ background: '#E3F2FD', color: '#1565C0', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem' }}>Expected: 1.92</span>
                                        </label>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                            <input type="range" min="1.50" max="3.00" step="0.01" style={{ flex: 1, accentColor: 'var(--primary)' }} value={fitmentFactor} onChange={e => setFitmentFactor(parseFloat(e.target.value))} />
                                            <input type="number" step="0.01" className="input" style={{ width: 80, textAlign: 'center', fontSize: '1.05rem', padding: '8px' }} value={fitmentFactor} onChange={e => setFitmentFactor(parseFloat(e.target.value) || 1.92)} />
                                        </div>
                                    </div>

                                    <div style={{ height: '1px', background: 'var(--border-light)', margin: '4px 0' }} />

                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16 }}>
                                        {/* Parameter 3: DA */}
                                        <div className="input-group">
                                            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
                                                {language === 'hi' ? 'महंगाई भत्ता (DA %)' : 'Expected DA Rate (%)'}
                                            </label>
                                            <div style={{ position: 'relative' }}>
                                                <input type="number" className="input" style={{ paddingRight: 36, fontSize: '1.05rem' }} value={daRate} onChange={e => setDaRate(parseInt(e.target.value) || 0)} />
                                                <span style={{ position: 'absolute', right: 16, top: 12, color: 'var(--text-muted)' }}>%</span>
                                            </div>
                                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4, display: 'block' }}>*Starts at 0% for new CPC</span>
                                        </div>

                                        {/* Parameter 4: TA */}
                                        <div className="input-group">
                                            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
                                                {language === 'hi' ? 'परिवहन भत्ता (TA)' : 'Transport Allowance'}
                                            </label>
                                            <div style={{ position: 'relative' }}>
                                                <span style={{ position: 'absolute', left: 14, top: 12, color: 'var(--text-muted)' }}>₹</span>
                                                <input type="number" className="input" style={{ paddingLeft: 34, fontSize: '1.05rem' }} value={ta} onChange={e => setTa(parseInt(e.target.value) || 0)} />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Parameter 5: HRA City */}
                                    <div className="input-group">
                                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
                                            {language === 'hi' ? 'शहर श्रेणी (HRA)' : 'City Category (HRA)'}
                                        </label>
                                        <div style={{ position: 'relative' }}>
                                            <span style={{ position: 'absolute', left: 14, top: 12, color: 'var(--text-muted)' }}><Building2 size={18} /></span>
                                            <select className="input" style={{ paddingLeft: 40, fontSize: '0.95rem', cursor: 'pointer' }} value={cityType} onChange={e => setCityType(parseInt(e.target.value))}>
                                                {CITIES.map(c => <option key={c.hra} value={c.hra}>{c.name} ({c.hra}%)</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Selection */}
                        <div className="card" style={{ border: 'none', borderRadius: '16px' }}><div className="card-body">
                            <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-secondary)' }}>
                                <TrendingUp size={18} /> {language === 'hi' ? 'त्वरित चयन (7th CPC)' : 'Quick Select (7th CPC Basic)'}
                            </h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                                {PAY_LEVELS.map(p => (
                                    <button
                                        key={p.level}
                                        onClick={() => setSeventhBasic(p.basic)}
                                        style={{
                                            padding: '8px 14px',
                                            background: seventhBasic === p.basic ? 'var(--primary)' : 'var(--bg-primary)',
                                            color: seventhBasic === p.basic ? 'white' : 'var(--text-primary)',
                                            border: `1px solid ${seventhBasic === p.basic ? 'var(--primary)' : 'var(--border)'}`,
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            fontSize: '0.85rem',
                                            fontWeight: 600,
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        L{p.level} - ₹{p.basic / 1000}k
                                    </button>
                                ))}
                            </div>
                        </div></div>
                    </div>

                    {/* Right Column - Results */}
                    <div className="flex-col" style={{ gap: 24, display: 'flex', flexDirection: 'column' }}>
                        <div className="card" style={{ background: 'white', border: 'none', borderRadius: '16px', borderTop: '6px solid var(--success)', overflow: 'hidden', boxShadow: '0 10px 40px rgba(46, 125, 50, 0.1)' }}>
                            <div style={{ padding: '0px' }}>
                                {/* Big Output Header */}
                                <div style={{ background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.05), rgba(46, 125, 50, 0.15))', padding: '30px', textAlign: 'center', borderBottom: '1px solid rgba(46, 125, 50, 0.1)' }}>
                                    <p style={{ color: 'var(--success)', fontWeight: 700, fontSize: '1rem', marginBottom: 4, letterSpacing: '1px', textTransform: 'uppercase' }}>
                                        {language === 'hi' ? 'अनुमानित इन-हैंड सैलरी' : 'Estimated Net In-Hand'}
                                    </p>
                                    <h2 style={{ fontSize: '3.5rem', fontWeight: 900, color: 'var(--text-primary)', margin: 0, fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                                        <span style={{ color: 'var(--success)', fontSize: '2.5rem' }}>₹</span>{net.toLocaleString('en-IN')}
                                    </h2>
                                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#E8F5E9', color: '#2E7D32', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600, marginTop: 12 }}>
                                        <CheckCircle size={16} /> 8th Pay Commission
                                    </div>
                                </div>

                                {/* Breakdowns */}
                                <div style={{ padding: '30px' }}>

                                    <h4 style={{ fontSize: '1.1rem', marginBottom: 16, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 8 }}>
                                        <PlusCircle size={18} color="var(--success)" /> {language === 'hi' ? 'आय (Earnings)' : 'Earnings'}
                                    </h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>8th CPC Basic Pay <span style={{ fontSize: '0.75rem', background: 'var(--bg-primary)', padding: '2px 6px', borderRadius: 4, marginLeft: 6 }}>{seventhBasic} × {fitmentFactor}</span></span>
                                            <strong style={{ fontSize: '1.05rem' }}>₹{basicPay.toLocaleString('en-IN')}</strong>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Dearness Allowance (DA @ {daRate}%)</span>
                                            <strong style={{ fontSize: '1.05rem' }}>₹{da.toLocaleString('en-IN')}</strong>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>House Rent Allowance (HRA @ {cityType}%)</span>
                                            <strong style={{ fontSize: '1.05rem' }}>₹{hra.toLocaleString('en-IN')}</strong>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Transport Allowance (TA + DA)</span>
                                            <strong style={{ fontSize: '1.05rem' }}>₹{tda.toLocaleString('en-IN')}</strong>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'var(--bg-primary)', borderRadius: '8px', marginTop: 4 }}>
                                            <strong style={{ color: 'var(--text-primary)' }}>Gross Salary</strong>
                                            <strong style={{ fontSize: '1.15rem', color: 'var(--primary)' }}>₹{gross.toLocaleString('en-IN')}</strong>
                                        </div>
                                    </div>

                                    <div style={{ height: '1px', background: 'var(--border-light)', margin: '24px 0' }} />

                                    <h4 style={{ fontSize: '1.1rem', marginBottom: 16, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 8 }}>
                                        <MinusCircle size={18} color="#D32F2F" /> {language === 'hi' ? 'कटौती (Deductions)' : 'Deductions (Estimates)'}
                                    </h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>NPS / Pension (10% of Basic + DA)</span>
                                            <strong style={{ fontSize: '1.05rem', color: '#D32F2F' }}>-₹{nps.toLocaleString('en-IN')}</strong>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>CGHS & Insurance</span>
                                            <strong style={{ fontSize: '1.05rem', color: '#D32F2F' }}>-₹{cghs.toLocaleString('en-IN')}</strong>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Income Tax (Est. Monthly)</span>
                                            <strong style={{ fontSize: '1.05rem', color: '#D32F2F' }}>-₹{tax.toLocaleString('en-IN')}</strong>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'rgba(211, 47, 47, 0.05)', borderRadius: '8px', marginTop: 4 }}>
                                            <strong style={{ color: 'var(--text-primary)' }}>Total Deductions</strong>
                                            <strong style={{ fontSize: '1.15rem', color: '#D32F2F' }}>-₹{deductions.toLocaleString('en-IN')}</strong>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Adding basic responsive style for the layout grid via styled-jsx */}
            <style jsx>{`
                input[type=range] {
                    -webkit-appearance: none;
                    width: 100%;
                    background: transparent;
                }
                input[type=range]::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    height: 20px;
                    width: 20px;
                    border-radius: 50%;
                    background: var(--primary);
                    cursor: pointer;
                    margin-top: -8px;
                    box-shadow: 0 2px 6px rgba(0,0,0,0.2);
                }
                input[type=range]::-webkit-slider-runnable-track {
                    width: 100%;
                    height: 6px;
                    cursor: pointer;
                    background: #E0E0E0;
                    border-radius: 4px;
                }
                @media (max-width: 1024px) {
                    .calculator-layout {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </div>
    );
}
