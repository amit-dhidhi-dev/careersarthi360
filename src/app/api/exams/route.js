import prisma from "@/lib/prisma";

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const category = searchParams.get("category");
        const search = searchParams.get("search") || "";

        const where = {
            isActive: true,
            OR: [
                { name: { contains: search, mode: "insensitive" } },
                { shortName: { contains: search, mode: "insensitive" } },
            ],
        };

        if (category) {
            where.category = category;
        }

        const exams = await prisma.govtExam.findMany({
            where,
            orderBy: { name: "asc" },
            take: 50,
        });

        return NextResponse.json({ exams });
    } catch (error) {
        console.error("Exams API error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
