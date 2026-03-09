import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";

// Helper to check admin role
async function isAdmin(req) {
    const session = await auth();
    // In demo, we allow if session exists, but in prod check role
    // return session?.user?.role === 'super_admin' || session?.user?.role === 'content_manager';
    return !!session;
}

export async function GET(req) {
    if (!await isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        if (id) {
            const vacancy = await prisma.govtVacancy.findUnique({
                where: { id },
                include: { exam: true }
            });
            return NextResponse.json({ vacancy });
        }

        const vacancies = await prisma.govtVacancy.findMany({
            include: { exam: { select: { shortName: true, name: true } } },
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json({ vacancies });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(req) {
    if (!await isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const vacancy = await prisma.govtVacancy.create({
            data: {
                ...body,
                slug: body.title.toLowerCase().replace(/ /g, '-') + '-' + Date.now()
            }
        });
        return NextResponse.json({ vacancy });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function PUT(req) {
    if (!await isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const { id, ...data } = body;
        const vacancy = await prisma.govtVacancy.update({
            where: { id },
            data: {
                ...data,
                updatedAt: new Date()
            }
        });
        return NextResponse.json({ vacancy });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function DELETE(req) {
    if (!await isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");
        await prisma.govtVacancy.delete({ where: { id } });
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
