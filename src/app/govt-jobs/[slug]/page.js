import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
    Calendar, MapPin, Building2, Users,
    IndianRupee, Globe, Share2, ArrowLeft,
    CheckCircle2, Clock, AlertCircle, FileText,
    ChevronRight, GraduationCap, Download, ExternalLink, Bookmark
} from 'lucide-react';
import { formatDate, formatSalary } from "@/lib/utils";

export async function generateMetadata({ params }) {
    const { slug } = params;
    const job = await prisma.govtVacancy.findUnique({
        where: { slug },
        include: { exam: true }
    });

    if (!job) return { title: 'Job Not Found' };

    const siteName = process.env.NEXT_PUBLIC_APP_NAME || 'CareerSarthi360';
    return {
        title: `${job.title} - ${job.department} Vacancy | ${siteName}`,
        description: `Apply for ${job.title} at ${job.department}. Total vacancies: ${job.totalVacancies}. Last date: ${formatDate(job.applyEndDate)}. Get eligibility and pay scale details.`,
        openGraph: {
            title: job.title,
            description: `Government Job Alert: ${job.title} at ${job.department}`,
            type: 'article',
        }
    };
}

export default async function GovtJobDetailPage({ params }) {
    const { slug } = params;
    const job = await prisma.govtVacancy.findUnique({
        where: { slug },
        include: { exam: true }
    });

    if (!job) notFound();

    // JSON-LD for JobPosting
    const jsonLd = {
        "@context": "https://schema.org/",
        "@type": "JobPosting",
        "title": job.title,
        "description": `Vacancy for ${job.title} in ${job.department}.`,
        "hiringOrganization": {
            "@type": "GovernmentOrganization",
            "name": job.department,
            "parentOrganization": { "@type": "GovernmentOrganization", "name": job.ministry }
        },
        "datePosted": job.createdAt?.toISOString() || new Date().toISOString(),
        "validThrough": job.applyEndDate?.toISOString(),
        "employmentType": "FULL_TIME",
        "jobLocation": {
            "@type": "Place",
            "address": { "@type": "PostalAddress", "addressRegion": job.state || "India", "addressCountry": "IN" }
        },
        "baseSalary": {
            "@type": "MonetaryAmount",
            "currency": "INR",
            "value": {
                "@type": "QuantitativeValue",
                "minValue": job.payScaleMin,
                "maxValue": job.payScaleMax,
                "unitText": "MONTH"
            }
        }
    };

    const isUrgent = job.applyEndDate && (new Date(job.applyEndDate) - new Date()) < (7 * 24 * 60 * 60 * 1000);

    return (
        <div style={{ paddingBottom: 80 }}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <div className="container">
                {/* Breadcrumb */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', color: 'var(--text-muted)', padding: '20px 0' }}>
                    <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
                    <ChevronRight size={14} />
                    <Link href="/govt-jobs" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Govt Jobs</Link>
                    <ChevronRight size={14} />
                    <span>{job.department}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: 30 }}>
                    {/* Main Content */}
                    <div className="flex-col" style={{ gap: 24 }}>
                        {/* Header Card */}
                        <div className="card"><div className="card-body" style={{ padding: 40 }}>
                            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                                <span className={`badge ${job.status === 'active' ? 'badge-success' : 'badge-warning'}`}>{job.status?.toUpperCase()}</span>
                                {job.exam && <span className="badge" style={{ background: 'var(--bg-secondary)', color: 'var(--primary)', border: 'none' }}>{job.exam.shortName}</span>}
                            </div>
                            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', marginBottom: 12, lineHeight: 1.2 }}>{job.title}</h1>
                            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: 24 }}>{job.department} {job.ministry ? `• ${job.ministry}` : ''}</p>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16, background: 'var(--bg-primary)', padding: 20, borderRadius: 12 }}>
                                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                                    <Users size={20} color="var(--primary)" />
                                    <div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Vacancies</div>
                                        <div style={{ fontWeight: 700 }}>{job.totalVacancies?.toLocaleString()}</div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                                    <GraduationCap size={20} color="var(--primary)" />
                                    <div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Education</div>
                                        <div style={{ fontWeight: 700, textTransform: 'capitalize' }}>{job.minEducation?.replace('_', ' ')}</div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                                    <IndianRupee size={20} color="var(--primary)" />
                                    <div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Pay Level</div>
                                        <div style={{ fontWeight: 700 }}>{job.payScale || '7th CPC'}</div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                                    <MapPin size={20} color="var(--primary)" />
                                    <div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Location</div>
                                        <div style={{ fontWeight: 700 }}>{job.state || 'India'}</div>
                                    </div>
                                </div>
                            </div>
                        </div></div>

                        {/* Dates Section */}
                        <div className="card"><div className="card-body">
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 20 }}>📅 Important Dates</h3>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <tbody>
                                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}><td style={{ padding: '12px 0', color: 'var(--text-secondary)' }}>Apply Start Date</td><td style={{ textAlign: 'right', fontWeight: 600 }}>{job.applyStartDate ? formatDate(job.applyStartDate) : 'N/A'}</td></tr>
                                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}><td style={{ padding: '12px 0', color: 'var(--text-secondary)' }}>Registration Last Date</td><td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--danger)' }}>{formatDate(job.applyEndDate)}</td></tr>
                                    <tr><td style={{ padding: '12px 0', color: 'var(--text-secondary)' }}>Exam Date</td><td style={{ textAlign: 'right', fontWeight: 600 }}>Coming Soon</td></tr>
                                </tbody>
                            </table>
                        </div></div>

                        {/* Eligibility Section */}
                        <div className="card"><div className="card-body">
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 20 }}>🎓 Eligibility Criteria</h3>
                            <div className="flex-col" style={{ gap: 16 }}>
                                <div style={{ padding: 20, background: 'var(--bg-primary)', borderRadius: 12, borderLeft: '4px solid var(--success)' }}>
                                    <div style={{ fontWeight: 700, marginBottom: 4 }}>Educational Qualification</div>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Candidate must possess a degree in relevant discipline from a recognized university.</p>
                                </div>
                                <div style={{ padding: 20, background: 'var(--bg-primary)', borderRadius: 12, borderLeft: '4px solid var(--primary)' }}>
                                    <div style={{ fontWeight: 700, marginBottom: 4 }}>Age Limit</div>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Minimum: {job.minAge} Years | Maximum: {job.maxAge} Years. Standard age relaxations apply.</p>
                                </div>
                            </div>
                        </div></div>

                        {/* Full Description / Table Placeholder */}
                        <div className="card"><div className="card-body">
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 20 }}>📄 Detail Notification</h3>
                            <div style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                <p>For detailed information regarding physical standards, syllabus, and examination pattern, please download the official notification PDF below.</p>
                            </div>
                        </div></div>
                    </div>

                    {/* Sidebar */}
                    <aside className="flex-col" style={{ gap: 24 }}>
                        <div className="card" style={{ position: 'sticky', top: 100, border: isUrgent ? '2px solid rgba(211,47,47,0.2)' : 'none' }}>
                            <div className="card-body" style={{ padding: 24 }}>
                                {isUrgent && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--danger)', marginBottom: 16, fontSize: '0.9rem', fontWeight: 700 }}>
                                        <Clock size={16} /> HURRY! ENDS SOON
                                    </div>
                                )}
                                <div style={{ marginBottom: 20 }}>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Apply Before</div>
                                    <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>{formatDate(job.applyEndDate)}</div>
                                </div>
                                <div className="flex-col" style={{ gap: 10 }}>
                                    <a href={job.applicationUrl || '#'} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg" style={{ width: '100%' }}>Apply Now <ExternalLink size={18} /></a>
                                    <a href={job.officialSite || '#'} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ width: '100%' }}>Official Website <Globe size={18} /></a>
                                </div>
                                <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid var(--border-light)', display: 'flex', justifyContent: 'center', gap: 16 }}>
                                    <button className="btn btn-ghost" style={{ padding: 8 }}><Bookmark size={18} /> Save</button>
                                    <button className="btn btn-ghost" style={{ padding: 8 }}><Share2 size={18} /> Share</button>
                                </div>
                            </div>
                        </div>

                        {/* AI CTA */}
                        <div className="card" style={{ background: 'linear-gradient(135deg, #1A237E, #4527A0)', color: 'white' }}>
                            <div className="card-body">
                                <h4 style={{ marginBottom: 8 }}>Prepare with Saarthi</h4>
                                <p style={{ fontSize: '0.8rem', opacity: 0.8, marginBottom: 16 }}>Get personalized syllabus, study material & strategy from our AI tutor.</p>
                                <Link href="/chatbot" className="btn" style={{ background: 'white', color: 'var(--primary)', fontWeight: 700, width: '100%' }}>Engage AI Sarthi</Link>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
