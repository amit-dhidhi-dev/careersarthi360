import { NextResponse } from "next/server";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";

export async function GET() {
    const session = await auth();

    if (!session?.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const userEmail = session.user.email;

        // Fetch user dashboard data: applications, saved jobs, and profile status
        const userData = await prisma.user.findUnique({
            where: { email: userEmail },
            include: {
                applications: {
                    take: 5,
                    orderBy: { createdAt: 'desc' },
                    include: { vacancy: true }
                },
                savedJobs: {
                    take: 5,
                    orderBy: { createdAt: 'desc' },
                    include: { vacancy: true }
                }
            }
        });

        if (!userData) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        return NextResponse.json({
            profile: {
                name: userData.name,
                email: userData.email,
                completionPercentage: userData.education ? 85 : 40, // Mock logic for completion
            },
            recentApplications: userData.applications,
            savedJobs: userData.savedJobs,
        });
    } catch (error) {
        console.error("Dashboard API error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
