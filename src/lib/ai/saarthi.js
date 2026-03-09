import prisma from "@/lib/prisma";
import { getEmbedding, cosineSimilarity, generateChatResponse } from "./gemini";

/**
 * Saarthi RAG Pipeline
 * 1. Get embedding for user query
 * 2. Search database for relevant Jobs/Exams (using simplistic keyword/semantic match for now)
 * 3. Generate response with context
 */
export async function handleSaarthiChat(userId, message) {
    try {
        // 1. Get embedding (optional, but good for real RAG)
        // const queryEmbedding = await getEmbedding(message);

        // 2. Fetch relevant context (Simplistic approach for now)
        // In a real high-scale app, we'd use pgvector search here.
        const [govtJobs, privateJobs, exams] = await Promise.all([
            prisma.govtVacancy.findMany({
                where: {
                    OR: [
                        { title: { contains: message, mode: 'insensitive' } },
                        { department: { contains: message, mode: 'insensitive' } }
                    ],
                    status: 'active'
                },
                take: 3
            }),
            prisma.privateJob.findMany({
                where: {
                    OR: [
                        { title: { contains: message, mode: 'insensitive' } },
                        { companyName: { contains: message, mode: 'insensitive' } },
                        { skillsRequired: { hasSome: [message] } }
                    ],
                    status: 'active'
                },
                take: 3
            }),
            prisma.govtExam.findMany({
                where: {
                    OR: [
                        { name: { contains: message, mode: 'insensitive' } },
                        { shortName: { contains: message, mode: 'insensitive' } }
                    ]
                },
                take: 2
            })
        ]);

        // Format context
        let context = "";
        if (govtJobs.length > 0) {
            context += "Relevant Govt Jobs:\n" + govtJobs.map(j => `- ${j.title} in ${j.department} (Apply by: ${j.applyEndDate})`).join("\n") + "\n\n";
        }
        if (privateJobs.length > 0) {
            context += "Relevant Private Jobs:\n" + privateJobs.map(j => `- ${j.title} at ${j.companyName} (Location: ${j.city})`).join("\n") + "\n\n";
        }
        if (exams.length > 0) {
            context += "Relevant Exams:\n" + exams.map(e => `- ${e.name} (${e.shortName})`).join("\n") + "\n\n";
        }

        // 3. Generate response
        const reply = await generateChatResponse(message, context);

        // Future: Save chat history to DB

        return {
            reply,
            suggestions: ["How to apply?", "View eligibility", "More jobs like this"]
        };
    } catch (error) {
        console.error("Saarthi Chat Logic Error:", error);
        return { reply: "I'm having a technical glitch. Can you ask that again?", suggestions: [] };
    }
}
