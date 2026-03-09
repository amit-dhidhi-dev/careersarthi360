import prisma from "@/lib/prisma";

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const type = searchParams.get("type"); // notes, pdf, quiz, etc.
        const examId = searchParams.get("examId");

        const where = {};
        if (type) where.type = type;
        if (examId) where.examId = examId;

        const materials = await prisma.studyMaterial.findMany({
            where,
            include: { exam: true },
            take: 20,
        });

        return NextResponse.json({ materials });
    } catch (error) {
        console.error("Study Materials API error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
