import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
    MapPin, Briefcase, ExternalLink, Bookmark,
    Share2, ChevronRight, Clock, CheckCircle2,
    Gift, Building2, Globe, Mail, IndianRupee
} from 'lucide-react';
import { formatSalary, getExperienceLabel } from "@/lib/utils";

export async function generateMetadata({ params }) {
    const { slug } = params;
    const job = await prisma.privateJob.findUnique({
        where: { slug }
    });

    if (!job) return { title: 'Job Not Found' };

    const siteName = process.env.NEXT_PUBLIC_APP_NAME || 'CareerSarthi360';
    return {
        title: `${job.title} at ${job.companyName} | ${siteName}`,
        description: `Looking for ${job.title} in ${job.city}? Apply at ${job.companyName}. Experience: ${getExperienceLabel(job.experienceMin, job.experienceMax)}. Skills: ${job.skillsRequired?.join(', ')}.`,
        openGraph: {
            title: `${job.title} - ${job.companyName}`,
            description: `Exclusive Job Opening: ${job.title} at ${job.companyName}`,
            type: 'article',
        }
    };
}

export default async function PrivateJobDetailPage({ params }) {
    const { slug } = params;
    const job = await prisma.privateJob.findUnique({
        where: { slug }
    });

    if (!job) notFound();

    // JSON-LD for JobPosting
    const jsonLd = {
        "@context": "https://schema.org/",
        "@type": "JobPosting",
        "title": job.title,
        "description": job.jobDescription,
        "hiringOrganization": {
            "@type": "Organization",
            "name": job.companyName,
            "logo": `https://ui-avatars.com/api/?name=${encodeURIComponent(job.companyName)}&background=1A237E&color=fff`
        },
        "datePosted": job.createdAt?.toISOString() || new Date().toISOString(),
        "employmentType": job.jobType === 'full_time' ? "FULL_TIME" : job.jobType?.toUpperCase(),
        "jobLocation": {
            "@type": "Place",
            "address": {
                "@type": "PostalAddress",
                "addressLocality": job.city,
                "addressRegion": job.state,
                "addressCountry": "IN"
            }
        },
        "baseSalary": {
            "@type": "MonetaryAmount",
            "currency": "INR",
            "value": {
                "@type": "QuantitativeValue",
                "minValue": job.salaryMin * 100000 / 12, // Converting LPA to monthly if stored as LPA
                "maxValue": job.salaryMax * 100000 / 12,
                "unitText": "MONTH"
            }
        }
    };

    return (
        <div style={{ paddingBottom: 80 }}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <div className="container">
                {/* Breadcrumb */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: 'var(--text-muted)', padding: '16px 0', flexWrap: 'wrap' }}>
                    <Link href="/" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Home</Link>
                    <ChevronRight size={14} />
                    <Link href="/private-jobs" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Private Jobs</Link>
                    <ChevronRight size={14} />
                    <span>{job.companyName}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 30 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        {/* Header card */}
                        <div className="card"><div className="card-body" style={{ padding: 32 }}>
                            <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                                <div style={{ width: 64, height: 64, borderRadius: 12, background: 'linear-gradient(135deg, var(--primary), #4527A0)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.8rem', flexShrink: 0 }}>
                                    {job.companyName.charAt(0)}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, marginBottom: 4, color: 'var(--text-primary)' }}>{job.title}</h1>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: 16 }}>{job.companyName} • {job.industry}</p>

                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.9rem', color: 'var(--text-secondary)', background: 'var(--bg-primary)', padding: '4px 12px', borderRadius: 99 }}>
                                            <MapPin size={14} /> {job.city}, {job.state}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.9rem', color: 'var(--text-secondary)', background: 'var(--bg-primary)', padding: '4px 12px', borderRadius: 99 }}>
                                            <Briefcase size={14} /> {getExperienceLabel(job.experienceMin, job.experienceMax)}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.9rem', color: 'var(--text-secondary)', background: 'var(--bg-primary)', padding: '4px 12px', borderRadius: 99 }}>
                                            <IndianRupee size={14} /> {job.salaryMin} - {job.salaryMax} LPA
                                        </div>
                                        <span className="badge badge-private" style={{ textTransform: 'capitalize' }}>{job.workMode}</span>
                                    </div>
                                </div>
                            </div>
                        </div></div>

                        {/* Description */}
                        <div className="card"><div className="card-body" style={{ padding: 32 }}>
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 20, borderBottom: '1px solid var(--border-light)', paddingBottom: 10 }}>📋 About the Role</h3>
                            <div style={{ lineHeight: 1.8, color: 'var(--text-secondary)', whiteSpace: 'pre-line' }}>
                                {job.jobDescription}
                            </div>
                        </div></div>

                        {/* Skills */}
                        <div className="card"><div className="card-body" style={{ padding: 32 }}>
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 20, borderBottom: '1px solid var(--border-light)', paddingBottom: 10 }}>🛠️ Technical Stack</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                {job.skillsRequired?.map(s => (
                                    <span key={s} style={{ padding: '8px 16px', borderRadius: 12, fontSize: '0.9rem', background: 'rgba(26,35,126,0.06)', color: 'var(--primary)', fontWeight: 600 }}>{s}</span>
                                ))}
                            </div>
                        </div></div>
                    </div>

                    {/* Sidebar */}
                    <aside className="flex-col" style={{ gap: 24 }}>
                        <div className="card" style={{ position: 'sticky', top: 100 }}>
                            <div className="card-body" style={{ padding: 24 }}>
                                <div className="flex-col" style={{ gap: 12 }}>
                                    <a href={job.applicationUrl || `mailto:${job.applyEmail}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                                        Apply Now <ExternalLink size={18} />
                                    </a>
                                    <button className="btn btn-outline" style={{ width: '100%' }}>
                                        <Bookmark size={18} /> Save Job
                                    </button>
                                </div>
                                <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid var(--border-light)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: '0.9rem' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>Status</span>
                                        <span style={{ color: 'var(--success)', fontWeight: 700 }}>Active</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: '0.9rem' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>Posted</span>
                                        <span style={{ fontWeight: 600 }}>{formatDate(job.createdAt)}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>Role Type</span>
                                        <span style={{ fontWeight: 600, textTransform: 'capitalize' }}>{job.jobType?.replace('_', ' ')}</span>
                                    </div>
                                </div>
                                <div style={{ marginTop: 20, textAlign: 'center' }}>
                                    <button className="btn btn-ghost" style={{ fontSize: '0.85rem' }}><Share2 size={16} /> Share Opportunity</button>
                                </div>
                            </div>
                        </div>

                        {/* Company Card */}
                        <div className="card" style={{ background: 'var(--bg-primary)', border: 'none' }}>
                            <div className="card-body">
                                <h4 style={{ marginBottom: 12 }}>Member Benefits</h4>
                                <ul style={{ padding: 0, listStyle: 'none', margin: 0, fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    <li style={{ display: 'flex', gap: 8 }}><CheckCircle2 size={16} color="var(--success)" /> Verified Recruiter</li>
                                    <li style={{ display: 'flex', gap: 8 }}><CheckCircle2 size={16} color="var(--success)" /> Direct Application</li>
                                    <li style={{ display: 'flex', gap: 8 }}><CheckCircle2 size={16} color="var(--success)" /> No Hidden Fees</li>
                                </ul>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
