import { PrismaClient } from '@prisma/client';

let prisma;

if (process.env.NODE_ENV === 'production') {
    // In production, create a new client instance
    prisma = new PrismaClient();
} else {
    // In development, reuse the global instance to avoid exhausting connections
    if (!globalThis.prisma) {
        globalThis.prisma = new PrismaClient();
    }
    prisma = globalThis.prisma;
}

export default prisma;
