import Elysia from "elysia";
import { authGuard } from "../../shared/jwt";
import { PaymentModel } from "./model";
import { PaymentService } from "./service";


export const payment = new Elysia({ prefix: "/payments" })
    .use(authGuard)
    .post("/on-ramp", async ({ userId, status }) => {
        await PaymentService.createOnRampTransaction(userId)

        return status(200, {
            message: "On-ramp transaction created successfully"
        })
    }, {
        response: {
            200: PaymentModel.createOnRampResponse,
            400: PaymentModel.createOnRampFailed,
            409: PaymentModel.createOnRampExpired
        }
    })