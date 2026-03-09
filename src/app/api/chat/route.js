import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { handleSaarthiChat } from "@/lib/ai/saarthi";

export async function POST(req) {
    try {
        const { message } = await req.json();
        const session = await auth();
        const userId = session?.user?.id;

        // Call the Saarthi RAG pipeline
        const { reply, suggestions } = await handleSaarthiChat(userId, message);

        return NextResponse.json({
            reply,
            suggestions: suggestions || ["Search Jobs", "Check Eligibility", "Help with Form"],
            status: "success"
        });
    } catch (error) {
        console.error("Chat API error:", error);
        return NextResponse.json({ error: "Chat failed" }, { status: 500 });
    }
}
