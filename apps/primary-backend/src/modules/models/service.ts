import { prisma } from "@repo/db"
import { status } from "elysia"


export abstract class ModelService {
    /**
     * get all models with pagination
     */
    static async getModels() {
        return await prisma.model.findMany({
            select: {
                id: true,
                name: true,
                company: {
                    select: {
                        name: true
                    }
                }
            },
            take: 50
        })
    }

    /**
     * get model by id
     * @param id 
     * @returns 
     */
    static async getModel(id: string) {
        const model = await prisma.model.findUnique({
            where: {
                id
            },
            select: {
                id: true,
                name: true,
                company: {
                    select: {
                        name: true
                    }
                },
                modelProviderMappings: {
                    select: {
                        provider: true,
                    }
                }
            }
        })

        if (!model) {
            throw status(404, "Model not found")
        }

        return model
    }

    /**
     * To get the providers for a model, we need to get the model provider mappings and then get the providers from the mappings
     */
    static async getProvidersForModel(modelId: string) {
        return await prisma.modelProviderMapping.findMany({
            where: {
                modelId,
            },
            select: {
                model: {
                    select: {
                        name: true,
                    }
                },
                provider: {
                    select: {
                        name: true,
                        website: true,
                        inputTokenCost: true,
                        outputTokenCost: true
                    }
                }
            }
        })
    }
}