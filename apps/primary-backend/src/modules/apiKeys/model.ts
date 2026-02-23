import { t } from "elysia";


export const ApiKeyModel = {
    createApiKeyBody: t.Object({
        name: t.String()
    }),

    createApiKeyResponse: t.Object({
        message: t.Literal("API key created successfully"),
        apiKeyId: t.String()
    }),

    createApiKeyFailed: t.Literal("Failed to create API key"),

    getApiKeysResponse: t.Object({
        apiKeys: t.Array(t.Object({
            id: t.String(),
            name: t.String(),
            key: t.String(),
            createdAt: t.Date()
        }))
    }),

    getApikeysFailed: t.Literal("Failed to get API keys"),

    updateApiKeyBody: t.Object({
        disabled: t.Boolean()
    }),

    updateApiKeyResponse: t.Object({
        message: t.Literal("API key updated successfully")
    }),

    updateApiKeyFailed: t.Literal("Failed to update API key"),

    deleteApiKeyResponse: t.Object({
        message: t.Literal("API key deleted successfully")
    }),

    deleteApiKeyFailed: t.Literal("Failed to delete API key")
}