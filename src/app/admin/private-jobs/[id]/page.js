'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useQuery, useMutation } from '@tanstack/react-query';
import { ArrowLeft, Save, X, Loader2, Building2, MapPin, Briefcase, Globe, Mail } from 'lucide-react';

export default function PrivateJobEditor() {
    const router = useRouter();
    const { id } = useParams();
    const isNew = id === 'new';

    const [formData, setFormData] = useState({
        title: '',
        companyName: '',
        industry: '',
        jobType: 'full_time',
        workMode: 'onsite',
        city: '',
        state: '',
        experienceMin: '',
        experienceMax: '',
        salaryMin: '',
        salaryMax: '',
        skillsRequired: '',
        jobDescription: '',
        applicationUrl: '',
        applyEmail: '',
        status: 'active'
    });

    const { data: jobData, isLoading: isFetching } = useQuery({
        queryKey: ['admin-private-job', id],
        queryFn: async () => {
            if (isNew) return null;
            const res = await fetch(`/api/admin/private-jobs?id=${id}`);
            const data = await res.json();
            return data.job;
        },
        enabled: !isNew
    });

    useEffect(() => {
        if (jobData) {
            setFormData({
                ...jobData,
                experienceMin: jobData.experienceMin || '',
                experienceMax: jobData.experienceMax || '',
                salaryMin: jobData.salaryMin || '',
                salaryMax: jobData.salaryMax || '',
                skillsRequired: jobData.skillsRequired?.join(', ') || ''
            });
        }
    }, [jobData]);

    const mutation = useMutation({
        mutationFn: async (data) => {
            const method = isNew ? 'POST' : 'PUT';
            const payload = {
                ...data,
                experienceMin: parseInt(data.experienceMin) || 0,
                experienceMax: parseInt(data.experienceMax) || 0,
                salaryMin: parseInt(data.salaryMin) || null,
                salaryMax: parseInt(data.salaryMax) || null,
                skillsRequired: data.skillsRequired.split(',').map(s => s.trim()).filter(s => s)
            };
            const res = await fetch('/api/admin/private-jobs', {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            return res.json();
        },
        onSuccess: () => router.push('/admin/private-jobs')
    });

    if (isFetching) return <div style={{ padding: 100, textAlign: 'center' }}><Loader2 className="spin" size={48} /></div>;

    return (
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <button className="btn btn-sm btn-outline" onClick={() => router.back()}><ArrowLeft size={16} /></button>
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>
                        {isNew ? 'Post Private Job' : `Edit: ${formData.title}`}
                    </h1>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                    <button className="btn btn-outline" onClick={() => router.back()}><X size={18} /> Cancel</button>
                    <button className="btn btn-primary" onClick={() => mutation.mutate(formData)} disabled={mutation.isPending}>
                        {mutation.isPending ? <Loader2 size={18} className="spin" /> : <Save size={18} />} Save Job
                    </button>
                </div>
            </div>

            <div className="grid grid-2" style={{ gap: 24 }}>
                <div className="card" style={{ gridColumn: 'span 2' }}>
                    <div className="card-body">
                        <h3 style={{ marginBottom: 20, borderBottom: '1px solid var(--border-light)', paddingBottom: 10 }}>Role & Company</h3>
                        <div className="grid grid-2" style={{ gap: 20 }}>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label className="label">Job Title</label>
                                <input className="input" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
                            </div>
                            <div>
                                <label className="label">Company Name</label>
                                <div style={{ position: 'relative' }}>
                                    <Building2 size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                    <input className="input" style={{ paddingLeft: 36 }} value={formData.companyName} onChange={e => setFormData({ ...formData, companyName: e.target.value })} required />
                                </div>
                            </div>
                            <div>
                                <label className="label">Industry</label>
                                <input className="input" value={formData.industry} onChange={e => setFormData({ ...formData, industry: e.target.value })} placeholder="e.g. IT, FinTech, E-commerce" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-body">
                        <h3 style={{ marginBottom: 20, borderBottom: '1px solid var(--border-light)', paddingBottom: 10 }}>Job Type & Location</h3>
                        <div className="flex-col" style={{ gap: 16 }}>
                            <div className="grid grid-2" style={{ gap: 16 }}>
                                <div>
                                    <label className="label">Type</label>
                                    <select className="input" value={formData.jobType} onChange={e => setFormData({ ...formData, jobType: e.target.value })}>
                                        <option value="full_time">Full Time</option>
                                        <option value="contract">Contract</option>
                                        <option value="internship">Internship</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="label">Work Mode</label>
                                    <select className="input" value={formData.workMode} onChange={e => setFormData({ ...formData, workMode: e.target.value })}>
                                        <option value="onsite">On-site</option>
                                        <option value="remote">Remote</option>
                                        <option value="hybrid">Hybrid</option>
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-2" style={{ gap: 16 }}>
                                <div>
                                    <label className="label">City</label>
                                    <input className="input" value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} />
                                </div>
                                <div>
                                    <label className="label">State</label>
                                    <input className="input" value={formData.state} onChange={e => setFormData({ ...formData, state: e.target.value })} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-body">
                        <h3 style={{ marginBottom: 20, borderBottom: '1px solid var(--border-light)', paddingBottom: 10 }}>Exp & Salary</h3>
                        <div className="flex-col" style={{ gap: 16 }}>
                            <div className="grid grid-2" style={{ gap: 16 }}>
                                <div>
                                    <label className="label">Min Exp (Yrs)</label>
                                    <input type="number" className="input" value={formData.experienceMin} onChange={e => setFormData({ ...formData, experienceMin: e.target.value })} />
                                </div>
                                <div>
                                    <label className="label">Max Exp (Yrs)</label>
                                    <input type="number" className="input" value={formData.experienceMax} onChange={e => setFormData({ ...formData, experienceMax: e.target.value })} />
                                </div>
                            </div>
                            <div className="grid grid-2" style={{ gap: 16 }}>
                                <div>
                                    <label className="label">Min Salary (LPA)</label>
                                    <input type="number" className="input" value={formData.salaryMin} onChange={e => setFormData({ ...formData, salaryMin: e.target.value })} />
                                </div>
                                <div>
                                    <label className="label">Max Salary (LPA)</label>
                                    <input type="number" className="input" value={formData.salaryMax} onChange={e => setFormData({ ...formData, salaryMax: e.target.value })} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card" style={{ gridColumn: 'span 2' }}>
                    <div className="card-body">
                        <h3 style={{ marginBottom: 20, borderBottom: '1px solid var(--border-light)', paddingBottom: 10 }}>Details & Contact</h3>
                        <div className="flex-col" style={{ gap: 16 }}>
                            <div>
                                <label className="label">Skills (Comma separated)</label>
                                <input className="input" value={formData.skillsRequired} onChange={e => setFormData({ ...formData, skillsRequired: e.target.value })} placeholder="React, Node.js, AWS" />
                            </div>
                            <div>
                                <label className="label">Description</label>
                                <textarea className="input" style={{ minHeight: 150 }} value={formData.jobDescription} onChange={e => setFormData({ ...formData, jobDescription: e.target.value })} />
                            </div>
                            <div className="grid grid-2" style={{ gap: 20 }}>
                                <div>
                                    <label className="label">Application URL</label>
                                    <div style={{ position: 'relative' }}>
                                        <Globe size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                        <input className="input" style={{ paddingLeft: 36 }} value={formData.applicationUrl} onChange={e => setFormData({ ...formData, applicationUrl: e.target.value })} />
                                    </div>
                                </div>
                                <div>
                                    <label className="label">Apply Email</label>
                                    <div style={{ position: 'relative' }}>
                                        <Mail size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                        <input className="input" style={{ paddingLeft: 36 }} value={formData.applyEmail} onChange={e => setFormData({ ...formData, applyEmail: e.target.value })} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
