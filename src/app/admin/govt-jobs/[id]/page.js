'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useQuery, useMutation } from '@tanstack/react-query';
import { ArrowLeft, Save, X, Loader2, Building2, Calendar, Users, GraduationCap, MapPin, IndianRupee } from 'lucide-react';

export default function GovtVacancyEditor() {
    const router = useRouter();
    const { id } = useParams();
    const isNew = id === 'new';

    const [formData, setFormData] = useState({
        title: '',
        department: '',
        ministry: '',
        state: '',
        totalVacancies: '',
        applyStartDate: '',
        applyEndDate: '',
        examId: '',
        minAge: '',
        maxAge: '',
        minEducation: 'graduation',
        payScale: '',
        payScaleMin: '',
        payScaleMax: '',
        status: 'active',
        officialSite: '',
        applicationUrl: '',
    });

    // Fetch existing data if editing
    const { data: vacancyData, isLoading: isFetching } = useQuery({
        queryKey: ['admin-govt-job', id],
        queryFn: async () => {
            if (isNew) return null;
            const res = await fetch(`/api/admin/govt-jobs?id=${id}`);
            const data = await res.json();
            return data.vacancy;
        },
        enabled: !isNew
    });

    // Fetch exams for dropdown
    const { data: examsData } = useQuery({
        queryKey: ['admin-exams-list'],
        queryFn: async () => {
            const res = await fetch('/api/admin/exams');
            return res.json();
        }
    });

    useEffect(() => {
        if (vacancyData) {
            setFormData({
                ...vacancyData,
                applyStartDate: vacancyData.applyStartDate ? new Date(vacancyData.applyStartDate).toISOString().split('T')[0] : '',
                applyEndDate: vacancyData.applyEndDate ? new Date(vacancyData.applyEndDate).toISOString().split('T')[0] : '',
                totalVacancies: vacancyData.totalVacancies || '',
                payScaleMin: vacancyData.payScaleMin || '',
                payScaleMax: vacancyData.payScaleMax || '',
                minAge: vacancyData.minAge || '',
                maxAge: vacancyData.maxAge || '',
            });
        }
    }, [vacancyData]);

    const mutation = useMutation({
        mutationFn: async (data) => {
            const method = isNew ? 'POST' : 'PUT';
            const res = await fetch('/api/admin/govt-jobs', {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...data,
                    totalVacancies: parseInt(data.totalVacancies) || null,
                    payScaleMin: parseInt(data.payScaleMin) || null,
                    payScaleMax: parseInt(data.payScaleMax) || null,
                    minAge: parseInt(data.minAge) || null,
                    maxAge: parseInt(data.maxAge) || null,
                    applyStartDate: data.applyStartDate ? new Date(data.applyStartDate) : null,
                    applyEndDate: data.applyEndDate ? new Date(data.applyEndDate) : null,
                })
            });
            return res.json();
        },
        onSuccess: () => {
            router.push('/admin/govt-jobs');
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        mutation.mutate(formData);
    };

    if (isFetching) return <div style={{ padding: 100, textAlign: 'center' }}><Loader2 className="spin" size={48} /></div>;

    return (
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <button className="btn btn-sm btn-outline" onClick={() => router.back()}><ArrowLeft size={16} /></button>
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>
                        {isNew ? 'Create New Vacancy' : `Edit: ${formData.title}`}
                    </h1>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                    <button className="btn btn-outline" onClick={() => router.back()}><X size={18} /> Cancel</button>
                    <button className="btn btn-primary" onClick={handleSubmit} disabled={mutation.isPending}>
                        {mutation.isPending ? <Loader2 size={18} className="spin" /> : <Save size={18} />} Save Changes
                    </button>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-2" style={{ gap: 24 }}>
                {/* Basic Info */}
                <div className="card" style={{ gridColumn: 'span 2' }}>
                    <div className="card-body">
                        <h3 style={{ marginBottom: 20, borderBottom: '1px solid var(--border-light)', paddingBottom: 10 }}>Basic Information</h3>
                        <div className="flex-col" style={{ gap: 20 }}>
                            <div>
                                <label className="label">Vacancy Title</label>
                                <input className="input" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required placeholder="e.g. SSC CGL 2024 Grade B Posts" />
                            </div>
                            <div className="grid grid-2" style={{ gap: 20 }}>
                                <div>
                                    <label className="label">Department</label>
                                    <div style={{ position: 'relative' }}>
                                        <Building2 size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                        <input className="input" style={{ paddingLeft: 36 }} value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })} placeholder="e.g. Income Tax Dept" />
                                    </div>
                                </div>
                                <div>
                                    <label className="label">Ministry</label>
                                    <input className="input" value={formData.ministry} onChange={e => setFormData({ ...formData, ministry: e.target.value })} placeholder="e.g. Ministry of Finance" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Logistics */}
                <div className="card">
                    <div className="card-body">
                        <h3 style={{ marginBottom: 20, borderBottom: '1px solid var(--border-light)', paddingBottom: 10 }}>Logistics & Status</h3>
                        <div className="flex-col" style={{ gap: 16 }}>
                            <div>
                                <label className="label">Related Exam</label>
                                <select className="input" value={formData.examId} onChange={e => setFormData({ ...formData, examId: e.target.value })}>
                                    <option value="">Select an Exam</option>
                                    {examsData?.exams?.map(ex => <option key={ex.id} value={ex.id}>{ex.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="label">Vacancy Status</label>
                                <select className="input" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                                    <option value="active">Active (Open)</option>
                                    <option value="upcoming">Upcoming</option>
                                    <option value="closed">Closed</option>
                                </select>
                            </div>
                            <div className="grid grid-2" style={{ gap: 16 }}>
                                <div>
                                    <label className="label">Total Posts</label>
                                    <div style={{ position: 'relative' }}>
                                        <Users size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                        <input type="number" className="input" style={{ paddingLeft: 36 }} value={formData.totalVacancies} onChange={e => setFormData({ ...formData, totalVacancies: e.target.value })} />
                                    </div>
                                </div>
                                <div>
                                    <label className="label">State / Region</label>
                                    <div style={{ position: 'relative' }}>
                                        <MapPin size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                        <input className="input" style={{ paddingLeft: 36 }} value={formData.state} onChange={e => setFormData({ ...formData, state: e.target.value })} placeholder="Leave empty for All India" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Dates & Money */}
                <div className="card">
                    <div className="card-body">
                        <h3 style={{ marginBottom: 20, borderBottom: '1px solid var(--border-light)', paddingBottom: 10 }}>Dates & Pay Scale</h3>
                        <div className="flex-col" style={{ gap: 16 }}>
                            <div className="grid grid-2" style={{ gap: 16 }}>
                                <div>
                                    <label className="label">Start Date</label>
                                    <input type="date" className="input" value={formData.applyStartDate} onChange={e => setFormData({ ...formData, applyStartDate: e.target.value })} />
                                </div>
                                <div>
                                    <label className="label">Apply End Date</label>
                                    <input type="date" className="input" value={formData.applyEndDate} onChange={e => setFormData({ ...formData, applyEndDate: e.target.value })} required />
                                </div>
                            </div>
                            <div>
                                <label className="label">Pay Scale Description</label>
                                <input className="input" value={formData.payScale} onChange={e => setFormData({ ...formData, payScale: e.target.value })} placeholder="e.g. Level 7 (44900 - 142400)" />
                            </div>
                            <div className="grid grid-2" style={{ gap: 16 }}>
                                <div>
                                    <label className="label">Min Pay (₹)</label>
                                    <input type="number" className="input" value={formData.payScaleMin} onChange={e => setFormData({ ...formData, payScaleMin: e.target.value })} />
                                </div>
                                <div>
                                    <label className="label">Max Pay (₹)</label>
                                    <input type="number" className="input" value={formData.payScaleMax} onChange={e => setFormData({ ...formData, payScaleMax: e.target.value })} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Eligibility */}
                <div className="card" style={{ gridColumn: 'span 2' }}>
                    <div className="card-body">
                        <h3 style={{ marginBottom: 20, borderBottom: '1px solid var(--border-light)', paddingBottom: 10 }}>Eligibility Criteria</h3>
                        <div className="grid grid-3" style={{ gap: 20 }}>
                            <div>
                                <label className="label">Minimum Education</label>
                                <div style={{ position: 'relative' }}>
                                    <GraduationCap size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                    <select className="input" style={{ paddingLeft: 36 }} value={formData.minEducation} onChange={e => setFormData({ ...formData, minEducation: e.target.value })}>
                                        <option value="tenth">10th</option>
                                        <option value="twelfth">12th</option>
                                        <option value="diploma">Diploma</option>
                                        <option value="graduation">Graduation</option>
                                        <option value="post_graduation">PG / PhD</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="label">Min Age</label>
                                <input type="number" className="input" value={formData.minAge} onChange={e => setFormData({ ...formData, minAge: e.target.value })} />
                            </div>
                            <div>
                                <label className="label">Max Age</label>
                                <input type="number" className="input" value={formData.maxAge} onChange={e => setFormData({ ...formData, maxAge: e.target.value })} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* URLs */}
                <div className="card" style={{ gridColumn: 'span 2' }}>
                    <div className="card-body">
                        <h3 style={{ marginBottom: 20, borderBottom: '1px solid var(--border-light)', paddingBottom: 10 }}>Official Links</h3>
                        <div className="grid grid-2" style={{ gap: 20 }}>
                            <div>
                                <label className="label">Official Website</label>
                                <input className="input" value={formData.officialSite} onChange={e => setFormData({ ...formData, officialSite: e.target.value })} placeholder="https://..." />
                            </div>
                            <div>
                                <label className="label">Direct Apply URL</label>
                                <input className="input" value={formData.applicationUrl} onChange={e => setFormData({ ...formData, applicationUrl: e.target.value })} placeholder="https://..." />
                            </div>
                        </div>
                    </div>
                </div>
            </form>

            <div style={{ marginTop: 40, padding: 30, background: 'var(--bg-primary)', borderRadius: 16, border: '1px dashed var(--border-light)', textAlign: 'center' }}>
                <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>Finalize all the details above. Double-check dates as they affect countdown counters on the frontend.</p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                    <button className="btn btn-outline" onClick={() => router.back()}>Discard Changes</button>
                    <button className="btn btn-primary btn-lg" onClick={handleSubmit} disabled={mutation.isPending}>
                        {mutation.isPending ? <Loader2 size={18} className="spin" /> : <Save size={18} />} {isNew ? 'Publish Vacancy' : 'Update Record'}
                    </button>
                </div>
            </div>
        </div>
    );
}
