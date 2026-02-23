import Elysia from "elysia";
import { authGuard } from "../../shared/jwt";
import { Model } from "./model";
import { ModelService } from "./service";

export const model = new Elysia({ prefix: "/models" })
    .use(authGuard)
    .get("/", async ({ status }) => {
        const models = await ModelService.getModels()

        return status(200, {
            models: models.map(model => ({
                id: model.id,
                name: model.name,
                companyName: model.company.name
            }))
        })
    })
    .get("/:id", async ({ params, status }) => {
        const model = await ModelService.getModel(params.id)

        return status(200, {
            id: model.id,
            name: model.name,
            companyName: model.company.name,
            providers: model.modelProviderMappings.map(mapping => mapping.provider.name)
        })
    }, {
        response: {
            200: Model.getModelResponse,
            404: Model.getModelNotFound
        }
    })
    .get('/:id/providers', async ({ params, status }) => {
        const response = await ModelService.getProvidersForModel(params.id)


        return status(200, {
            name: response[0].model.name,
            providers: response.map(mapping => ({
                name: mapping.provider.name,
                website: mapping.provider.website,
                inputTokenCost: mapping.provider.inputTokenCost,
                outputTokenCost: mapping.provider.outputTokenCost
            }))
        })
    }, {
        response: {
            200: Model.getProvidersResponse,
            500: Model.getProvidersFailed
        }
    })
