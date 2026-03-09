import prisma from "@/lib/prisma";

export default async function sitemap() {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://careersarthi360.com';

    // Core Pages
    const routes = [
        '',
        '/govt-jobs',
        '/private-jobs',
        '/exams',
        '/career-guide',
        '/chatbot',
        '/tools',
        '/age-calculator',
        '/photo-resizer',
        '/salary-calculator',
        '/eligibility-checker',
        '/document-checklist',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'daily' : 'weekly',
        priority: route === '' ? 1 : 0.8,
    }));

    // Dynamic Govt Jobs
    const govtJobs = await prisma.govtVacancy.findMany({ select: { slug: true, updatedAt: true } });
    const govtUrls = govtJobs.map((job) => ({
        url: `${baseUrl}/govt-jobs/${job.slug}`,
        lastModified: job.updatedAt,
        changeFrequency: 'weekly',
        priority: 0.7,
    }));

    // Dynamic Private Jobs
    const privateJobs = await prisma.privateJob.findMany({ select: { slug: true, updatedAt: true } });
    const privateUrls = privateJobs.map((job) => ({
        url: `${baseUrl}/private-jobs/${job.slug}`,
        lastModified: job.updatedAt,
        changeFrequency: 'weekly',
        priority: 0.6,
    }));

    return [...routes, ...govtUrls, ...privateUrls];
}
