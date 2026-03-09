import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function getEmbedding(text) {
    try {
        const model = genAI.getGenerativeModel({ model: "embedding-001" });
        const result = await model.embedContent(text);
        return result.embedding.values;
    } catch (error) {
        console.error("Embedding error:", error);
        return null;
    }
}

export async function generateChatResponse(prompt, context = "") {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const fullPrompt = `
      You are Saarhi, an AI Career Assistant for CareerSarthi360.
      Your goal is to help Indian students and job seekers find government and private jobs.
      
      Context from our database:
      ${context}
      
      User Query:
      ${prompt}
      
      Guidelines:
      1. Respond in the same language as the user (Hindi/English).
      2. Be encouraging and helpful.
      3. Use the provided context to give specific job/exam recommendations.
      4. Format your response with markdown (bolding, lists).
    `;

        const result = await model.generateContent(fullPrompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Chat generation error:", error);
        return "I'm having trouble thinking right now. Please try again later!";
    }
}

export function cosineSimilarity(vecA, vecB) {
    let dotProduct = 0;
    let mA = 0;
    let mB = 0;
    for (let i = 0; i < vecA.length; i++) {
        dotProduct += vecA[i] * vecB[i];
        mA += vecA[i] * vecA[i];
        mB += vecB[i] * vecB[i];
    }
    mA = Math.sqrt(mA);
    mB = Math.sqrt(mB);
    return dotProduct / (mA * mB);
}
