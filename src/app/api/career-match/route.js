import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";

export async function POST(req) {
    try {
        const session = await auth();
        const { education, skills, interests } = await req.json();

        // v2 logic: Weighted search
        // 1. Govt Vacancies matching education
        // 2. Private Jobs matching multiple skills

        // In v2, we calculate a "match score" based on overlap
        const [govtResults, privateResults] = await Promise.all([
            prisma.govtVacancy.findMany({
                where: {
                    status: "active",
                    minEducation: education || undefined,
                },
                take: 10,
            }),
            prisma.privateJob.findMany({
                where: {
                    status: "active",
                    OR: [
                        { skillsRequired: { hasSome: skills || [] } },
                        { title: { contains: Array.isArray(interests) ? interests[0] : interests, mode: 'insensitive' } }
                    ]
                },
                take: 10,
            }),
        ]);

        // Simple Scoring / Reranking
        const govtMatches = govtResults.map(j => ({
            ...j,
            matchScore: 90, // Since education is a hard match
            type: 'govt'
        }));

        const privateMatches = privateResults.map(j => {
            let score = 50;
            const skillsOverlap = j.skillsRequired.filter(s => skills?.includes(s)).length;
            score += (skillsOverlap / j.skillsRequired.length) * 50;
            return { ...j, matchScore: Math.round(score), type: 'private' };
        }).sort((a, b) => b.matchScore - a.matchScore);

        return NextResponse.json({
            matches: {
                govt: govtMatches.slice(0, 5),
                private: privateMatches.slice(0, 5),
            },
            summary: `Found ${govtMatches.length + privateMatches.length} strong matches for your profile!`
        });
    } catch (error) {
        console.error("Match API error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
