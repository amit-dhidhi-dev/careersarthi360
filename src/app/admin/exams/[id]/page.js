'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useQuery, useMutation } from '@tanstack/react-query';
import { ArrowLeft, Save, X, Loader2, GraduationCap, Globe, BookOpen, Clock } from 'lucide-react';

export default function ExamEditor() {
    const router = useRouter();
    const { id } = useParams();
    const isNew = id === 'new';

    const [formData, setFormData] = useState({
        name: '',
        shortName: '',
        conductingBody: '',
        category: 'ssc',
        minAge: '',
        maxAge: '',
        minEducation: 'graduation',
        description: '',
        officialWebsite: '',
        examFrequency: 'annual',
        isActive: true
    });

    const { data: examData, isLoading: isFetching } = useQuery({
        queryKey: ['admin-exam', id],
        queryFn: async () => {
            if (isNew) return null;
            const res = await fetch(`/api/admin/exams?id=${id}`);
            const data = await res.json();
            return data.exam;
        },
        enabled: !isNew
    });

    useEffect(() => {
        if (examData) {
            setFormData({
                ...examData,
                minAge: examData.minAge || '',
                maxAge: examData.maxAge || '',
            });
        }
    }, [examData]);

    const mutation = useMutation({
        mutationFn: async (data) => {
            const method = isNew ? 'POST' : 'PUT';
            const payload = {
                ...data,
                minAge: parseInt(data.minAge) || null,
                maxAge: parseInt(data.maxAge) || null,
            };
            const res = await fetch('/api/admin/exams', {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            return res.json();
        },
        onSuccess: () => router.push('/admin/exams')
    });

    if (isFetching) return <div style={{ padding: 100, textAlign: 'center' }}><Loader2 className="spin" size={48} /></div>;

    return (
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <button className="btn btn-sm btn-outline" onClick={() => router.back()}><ArrowLeft size={16} /></button>
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>
                        {isNew ? 'Define New Exam' : `Edit: ${formData.shortName}`}
                    </h1>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                    <button className="btn btn-outline" onClick={() => router.back()}><X size={18} /> Cancel</button>
                    <button className="btn btn-primary" onClick={() => mutation.mutate(formData)} disabled={mutation.isPending}>
                        {mutation.isPending ? <Loader2 size={18} className="spin" /> : <Save size={18} />} Save Exam
                    </button>
                </div>
            </div>

            <div className="card">
                <div className="card-body" style={{ padding: 32 }}>
                    <div className="flex-col" style={{ gap: 20 }}>
                        <div className="grid grid-2" style={{ gap: 20 }}>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label className="label">Exam Full Name</label>
                                <input className="input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                            </div>
                            <div>
                                <label className="label">Short Name / Code</label>
                                <input className="input" value={formData.shortName} onChange={e => setFormData({ ...formData, shortName: e.target.value })} placeholder="e.g. SSC CGL" />
                            </div>
                            <div>
                                <label className="label">Conducting Body</label>
                                <input className="input" value={formData.conductingBody} onChange={e => setFormData({ ...formData, conductingBody: e.target.value })} placeholder="e.g. Staff Selection Commission" />
                            </div>
                        </div>

                        <div className="grid grid-2" style={{ gap: 20 }}>
                            <div>
                                <label className="label">Category</label>
                                <select className="input" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                    <option value="upsc">UPSC</option>
                                    <option value="ssc">SSC</option>
                                    <option value="railway">Railway</option>
                                    <option value="banking">Banking</option>
                                    <option value="defence">Defence</option>
                                    <option value="state_psc">State PSC</option>
                                </select>
                            </div>
                            <div>
                                <label className="label">Frequency</label>
                                <select className="input" value={formData.examFrequency} onChange={e => setFormData({ ...formData, examFrequency: e.target.value })}>
                                    <option value="annual">Annual</option>
                                    <option value="biannual">Bi-Annual</option>
                                    <option value="irregular">Irregular</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-3" style={{ gap: 20 }}>
                            <div>
                                <label className="label">Min Education</label>
                                <select className="input" value={formData.minEducation} onChange={e => setFormData({ ...formData, minEducation: e.target.value })}>
                                    <option value="tenth">10th</option>
                                    <option value="twelfth">12th</option>
                                    <option value="graduation">Graduation</option>
                                </select>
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

                        <div>
                            <label className="label">General Description</label>
                            <textarea className="input" style={{ minHeight: 120 }} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                        </div>

                        <div>
                            <label className="label">Official Website</label>
                            <div style={{ position: 'relative' }}>
                                <Globe size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} />
                                <input className="input" style={{ paddingLeft: 36 }} value={formData.officialWebsite} onChange={e => setFormData({ ...formData, officialWebsite: e.target.value })} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 }}>
                            <input type="checkbox" id="exam-active" checked={formData.isActive} onChange={e => setFormData({ ...formData, isActive: e.target.checked })} />
                            <label htmlFor="exam-active" style={{ fontWeight: 600 }}>This Exam is currently active/ongoing</label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
