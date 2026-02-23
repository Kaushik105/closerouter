import { t } from "elysia";


export const Model = {
    getModelsResponse: t.Object({
        models: t.Array(t.Object({
            id: t.String(),
            name: t.String(),
            companyName: t.String(),
        }))
    }),

    getModelResponse: t.Object({
        id: t.String(),
        name: t.String(),
        companyName: t.String(),
        providers: t.Array(t.String())
    }),

    getModelNotFound: t.Literal("Model not found"),

    getProvidersResponse: t.Object({
        name: t.String(),
        providers: t.Array(t.Object({
            name: t.String(),
            website: t.String(),
            inputTokenCost: t.Number(),
            outputTokenCost: t.Number()
        }))
    }),

    getProvidersFailed: t.Literal("Failed to fetch providers for the model")

}