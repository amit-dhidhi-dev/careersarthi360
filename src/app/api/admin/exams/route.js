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
            const exam = await prisma.govtExam.findUnique({ where: { id } });
            return NextResponse.json({ exam });
        }

        const exams = await prisma.govtExam.findMany({
            orderBy: { name: 'asc' }
        });
        return NextResponse.json({ exams });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(req) {
    if (!await isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const exam = await prisma.govtExam.create({
            data: {
                ...body,
                slug: body.shortName?.toLowerCase() || body.name.toLowerCase().replace(/ /g, '-')
            }
        });
        return NextResponse.json({ exam });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function PUT(req) {
    if (!await isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const { id, ...data } = body;
        const exam = await prisma.govtExam.update({
            where: { id },
            data: {
                ...data,
                updatedAt: new Date()
            }
        });
        return NextResponse.json({ exam });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function DELETE(req) {
    if (!await isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");
        await prisma.govtExam.delete({ where: { id } });
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
