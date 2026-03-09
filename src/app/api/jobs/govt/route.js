import prisma from "@/lib/prisma";

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "10");
        const search = searchParams.get("search") || "";
        const category = searchParams.get("category");
        const state = searchParams.get("state");
        const skip = (page - 1) * limit;

        const where = {
            status: "active",
            OR: [
                { title: { contains: search, mode: "insensitive" } },
                { department: { contains: search, mode: "insensitive" } },
            ],
        };

        if (category) {
            where.exam = { category: category };
        }
        if (state) {
            where.state = state;
        }

        const [vacancies, total] = await Promise.all([
            prisma.govtVacancy.findMany({
                where,
                include: { exam: true },
                skip,
                take: limit,
                orderBy: { applyEndDate: "asc" },
            }),
            prisma.govtVacancy.count({ where }),
        ]);

        return NextResponse.json({
            vacancies,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        console.error("Govt Jobs API error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
