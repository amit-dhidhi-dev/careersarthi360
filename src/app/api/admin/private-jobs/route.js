import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";

async function isAdmin(req) {
    const session = await auth();
    return !!session;
}

export async function GET(req) {
    if (!await isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        if (id) {
            const job = await prisma.privateJob.findUnique({ where: { id } });
            return NextResponse.json({ job });
        }

        const jobs = await prisma.privateJob.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json({ jobs });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(req) {
    if (!await isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const job = await prisma.privateJob.create({
            data: {
                ...body,
                slug: body.title.toLowerCase().replace(/ /g, '-') + '-' + Date.now()
            }
        });
        return NextResponse.json({ job });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function PUT(req) {
    if (!await isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const { id, ...data } = body;
        const job = await prisma.privateJob.update({
            where: { id },
            data: {
                ...data,
                updatedAt: new Date()
            }
        });
        return NextResponse.json({ job });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function DELETE(req) {
    if (!await isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");
        await prisma.privateJob.delete({ where: { id } });
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
