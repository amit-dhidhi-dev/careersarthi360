'use client';
import { useState } from 'react';
import { useStore } from '@/lib/store';
import { User, Mail, Phone, MapPin, GraduationCap, Briefcase, Camera, Settings, Lock, Bell, Shield, ChevronRight } from 'lucide-react';

export default function ProfilePage() {
    const { language, user } = useStore();
    const [activeTab, setActiveTab] = useState('personal');
    const [isEditing, setIsEditing] = useState(false);

    const [formData, setFormData] = useState({
        name: user?.name || 'Rahul Kumar',
        email: user?.email || 'rahul@example.com',
        phone: '+91 9876543210',
        state: 'Uttar Pradesh',
        education: 'Graduation',
        interests: ['SSC CGL', 'IBPS PO', 'Railway NTPC'],
        language: language === 'hi' ? 'Hindi' : 'English'
    });

    const SAVED_JOBS = [
        { id: 1, title: 'SSC CGL 2025 - Auditor', company: 'CAG', date: '2 days ago' },
        { id: 2, title: 'Software Engineer', company: 'TCS', date: '5 days ago' }
    ];

    return (
        <div className="container" style={{ padding: '40px 20px 100px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 30 }}>
                {/* Sidebar Nav */}
                <aside>
                    <div className="card" style={{ padding: '24px 12px' }}>
                        <div style={{ textAlign: 'center', marginBottom: 24 }}>
                            <div style={{ position: 'relative', width: 90, height: 90, margin: '0 auto 16px' }}>
                                <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 700 }}>
                                    {formData.name.charAt(0)}
                                </div>
                                <button style={{ position: 'absolute', bottom: 0, right: 0, width: 32, height: 32, borderRadius: '50%', background: 'white', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>
                                    <Camera size={16} color="var(--primary)" />
                                </button>
                            </div>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: 4 }}>{formData.name}</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{formData.email}</p>
                        </div>

                        <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                            {[
                                { id: 'personal', label: 'Personal Info', labelHi: 'व्यक्तिगत जानकारी', icon: <User size={18} /> },
                                { id: 'education', label: 'Education & Career', labelHi: 'शिक्षा और करियर', icon: <GraduationCap size={18} /> },
                                { id: 'settings', label: 'Account Settings', labelHi: 'सेटिंग्स', icon: <Settings size={18} /> },
                                { id: 'security', label: 'Safety & Privacy', labelHi: 'सुरक्षा और प्राइवेसी', icon: <Shield size={18} /> },
                            ].map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 12,
                                        padding: '12px 16px',
                                        borderRadius: 'var(--radius-md)',
                                        border: 'none',
                                        background: activeTab === item.id ? 'var(--bg-primary)' : 'transparent',
                                        color: activeTab === item.id ? 'var(--primary)' : 'var(--text-secondary)',
                                        fontWeight: activeTab === item.id ? 700 : 500,
                                        cursor: 'pointer',
                                        textAlign: 'left',
                                        transition: '0.2s'
                                    }}
                                >
                                    {item.icon}
                                    <span style={{ fontSize: '0.9rem' }}>{language === 'hi' ? item.labelHi : item.label}</span>
                                </button>
                            ))}
                        </nav>
                    </div>
                </aside>

                {/* Content Area */}
                <main>
                    {activeTab === 'personal' && (
                        <div className="card">
                            <div className="card-header flex-between">
                                <h3 style={{ fontSize: '1.25rem' }}>{language === 'hi' ? 'व्यक्तिगत जानकारी' : 'Personal Information'}</h3>
                                <button
                                    className="btn btn-ghost btn-sm"
                                    onClick={() => setIsEditing(!isEditing)}
                                    style={{ color: 'var(--primary)', fontWeight: 700 }}
                                >
                                    {isEditing ? (language === 'hi' ? 'कैंसिल' : 'Cancel') : (language === 'hi' ? 'एडिट करें' : 'Edit Profile')}
                                </button>
                            </div>
                            <div className="card-body">
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                                    <div className="form-group">
                                        <label className="profile-label">{language === 'hi' ? 'पूरा नाम' : 'Full Name'}</label>
                                        {isEditing ? (
                                            <input className="input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                                        ) : (
                                            <div className="profile-value">{formData.name}</div>
                                        )}
                                    </div>
                                    <div className="form-group">
                                        <label className="profile-label">{language === 'hi' ? 'ईमेल आईडी' : 'Email Address'}</label>
                                        <div className="profile-value">{formData.email}</div>
                                    </div>
                                    <div className="form-group">
                                        <label className="profile-label">{language === 'hi' ? 'मोबाइल नंबर' : 'Phone Number'}</label>
                                        {isEditing ? (
                                            <input className="input" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                                        ) : (
                                            <div className="profile-value">{formData.phone}</div>
                                        )}
                                    </div>
                                    <div className="form-group">
                                        <label className="profile-label">{language === 'hi' ? 'राज्य' : 'State'}</label>
                                        {isEditing ? (
                                            <select className="input" value={formData.state} onChange={e => setFormData({ ...formData, state: e.target.value })}>
                                                <option>Uttar Pradesh</option>
                                                <option>Delhi</option>
                                                <option>Bihar</option>
                                            </select>
                                        ) : (
                                            <div className="profile-value">{formData.state}</div>
                                        )}
                                    </div>
                                </div>

                                {isEditing && (
                                    <div style={{ marginTop: 30, display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
                                        <button className="btn btn-outline" onClick={() => setIsEditing(false)}>Cancel</button>
                                        <button className="btn btn-primary" onClick={() => setIsEditing(false)}>Save Changes</button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'education' && (
                        <div className="card">
                            <div className="card-header"><h3 style={{ fontSize: '1.25rem' }}>{language === 'hi' ? 'शिक्षा और करियर' : 'Education & Career'}</h3></div>
                            <div className="card-body">
                                <div style={{ marginBottom: 30 }}>
                                    <label className="profile-label">{language === 'hi' ? 'शिक्षा स्तर' : 'Education Level'}</label>
                                    <div className="profile-value">{formData.education}</div>
                                </div>
                                <div style={{ marginBottom: 30 }}>
                                    <label className="profile-label" style={{ marginBottom: 16, display: 'block' }}>{language === 'hi' ? 'आपकी पसंदीदा परीक्षाएं' : 'Target Exams'}</label>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                                        {formData.interests.map(item => (
                                            <div key={item} className="badge badge-govt" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>{item}</div>
                                        ))}
                                        <button className="badge" style={{ padding: '8px 16px', background: 'var(--bg-primary)', border: '1px dashed var(--primary)', color: 'var(--primary)', cursor: 'pointer' }}>+ Add New</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div className="card">
                            <div className="card-header"><h3 style={{ fontSize: '1.25rem' }}>{language === 'hi' ? 'अकाउंट सेटिंग्स' : 'Account Settings'}</h3></div>
                            <div className="card-body">
                                <div className="flex-between" style={{ padding: '16px 0', borderBottom: '1px solid var(--border-light)' }}>
                                    <div>
                                        <h4 style={{ fontSize: '1rem', marginBottom: 4 }}>{language === 'hi' ? 'भाषा' : 'Language'}</h4>
                                        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{language === 'hi' ? 'प्लेटफॉर्म की भाषा चुनें' : 'Change the platform language'}</p>
                                    </div>
                                    <div style={{ fontWeight: 600, color: 'var(--primary)' }}>{formData.language}</div>
                                </div>
                                <div className="flex-between" style={{ padding: '16px 0', borderBottom: '1px solid var(--border-light)' }}>
                                    <div>
                                        <h4 style={{ fontSize: '1rem', marginBottom: 4 }}>{language === 'hi' ? 'ईमेल सूचनाएं' : 'Email Notifications'}</h4>
                                        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{language === 'hi' ? 'नई नौकरी के अपडेट ईमेल पर पाएं' : 'Get job alerts on your email'}</p>
                                    </div>
                                    <label className="switch">
                                        <input type="checkbox" defaultChecked />
                                        <span className="slider round"></span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>

            <style jsx>{`
        .profile-label {
          font-size: 0.82rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 700;
          display: block;
          margin-bottom: 4px;
        }
        .profile-value {
          font-size: 1rem;
          font-weight: 500;
          padding: 8px 0;
          border-bottom: 1px solid var(--border-light);
        }
        
        /* Switch Style */
        .switch { position: relative; display: inline-block; width: 44px; height: 24px; }
        .switch input { opacity: 0; width: 0; height: 0; }
        .slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #ccc; transition: .4s; }
        .slider:before { position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; transition: .4s; }
        input:checked + .slider { background-color: var(--primary); }
        input:focus + .slider { box-shadow: 0 0 1px var(--primary); }
        input:checked + .slider:before { transform: translateX(20px); }
        .slider.round { border-radius: 24px; }
        .slider.round:before { border-radius: 50%; }

        @media (max-width: 900px) {
          div[style*="grid-template-columns: 280px 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}
