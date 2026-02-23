import { prisma } from "@repo/db";
import { status } from "elysia";


export abstract class ApiKeyService {
    static async createApiKey(name: string, userId: string) {
        const apiKey = await prisma.apiKey.create({
            data: {
                name,
                userId,
                key: `sk-or-v1-${crypto.randomUUID()}`
            }
        })

        if (!apiKey) {
            throw status(404, "Failed to create API key")
        }

        return apiKey.id
    }

    static async getApiKeys(userId: string) {
        return await prisma.apiKey.findMany({
            where: {
                userId,
                deleted: false
            },
            select: {
                id: true,
                name: true,
                key: true,
                createdAt: true
            },
            take: 25,
        })
    }

    static async deleteApiKey(apiKeyId: string, userId: string) {
        const deleted = await prisma.apiKey.update({
            where: {
                id: apiKeyId,
                userId
            },
            data: {
                deleted: true
            }
        })

        if (!deleted) {
            throw status(404, "")
        }
    }

    static async updateApiKey(apiKeyId: string, userId: string, disabled: boolean) {
        const updated = await prisma.apiKey.update({
            where: {
                id: apiKeyId,
                userId
            },
            data: {
                disabled: disabled
            }
        })

        if (!updated) {
            throw status(404, "Not Found")
        }

        return updated
    }
}