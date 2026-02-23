import { t } from "elysia";



export const PaymentModel = {
    createOnRampResponse: t.Object({
        message: t.Literal("On-ramp transaction created successfully")
    }),

    createOnRampExpired: t.Literal("On-ramp transaction has already been claimed"),

    createOnRampFailed: t.Literal("Failed to create on-ramp transaction")

}