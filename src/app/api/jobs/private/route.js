import prisma from "@/lib/prisma";

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "10");
        const search = searchParams.get("search") || "";
        const industry = searchParams.get("industry");
        const city = searchParams.get("city");
        const skip = (page - 1) * limit;

        const where = {
            status: "active",
            OR: [
                { title: { contains: search, mode: "insensitive" } },
                { companyName: { contains: search, mode: "insensitive" } },
            ],
        };

        if (industry) {
            where.industry = industry;
        }
        if (city) {
            where.city = city;
        }

        const [jobs, total] = await Promise.all([
            prisma.privateJob.findMany({
                where,
                skip,
                take: limit,
                orderBy: { postedAt: "desc" },
            }),
            prisma.privateJob.count({ where }),
        ]);

        return NextResponse.json({
            jobs,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        console.error("Private Jobs API error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
