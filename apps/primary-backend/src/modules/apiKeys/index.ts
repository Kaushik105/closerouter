import Elysia from "elysia";
import { authGuard } from "../../shared/jwt";
import { ApiKeyModel } from "./model";
import { ApiKeyService } from "./service";


export const apiKey = new Elysia({ prefix: "/api-keys" })
    .use(authGuard)
    .get("/", async ({ status, userId }) => {
        const response = await ApiKeyService.getApiKeys(userId);
        return status(200, {
            apiKeys: response
        })
    }, {
        response: {
            200: ApiKeyModel.getApiKeysResponse,
            404: ApiKeyModel.getApikeysFailed
        }
    })
    .post("/", async ({ body, status, userId }) => {
        const response = await ApiKeyService.createApiKey(body.name, userId);
        return status(200, {
            message: "API key created successfully",
            apiKeyId: response
        })
    }, {
        body: ApiKeyModel.createApiKeyBody,
        response: {
            200: ApiKeyModel.createApiKeyResponse,
            404: ApiKeyModel.createApiKeyFailed
        }
    })
    .patch("/:id", async ({ params, body, status, userId }) => {
        await ApiKeyService.updateApiKey(params.id, userId, body.disabled);

        return status(200, {
            message: "API key updated successfully"
        })

    }, {
        body: ApiKeyModel.updateApiKeyBody,
        response: {
            200: ApiKeyModel.updateApiKeyResponse,
            404: ApiKeyModel.updateApiKeyFailed
        }
    })
    .delete("/:id", async ({ params, status, userId }) => {
        await ApiKeyService.deleteApiKey(params.id, userId);

        return status(200, {
            message: "API key deleted successfully"
        })
    }, {
        body: ApiKeyModel.updateApiKeyBody,
        response: {
            200: ApiKeyModel.deleteApiKeyResponse,
            404: ApiKeyModel.deleteApiKeyFailed
        }
    })