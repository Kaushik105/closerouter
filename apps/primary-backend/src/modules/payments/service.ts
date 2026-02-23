import { prisma } from "@repo/db";
import { status } from "elysia";

const ON_RAMP_CREDIT_AMOUNT = 1000

export abstract class PaymentService {
    /**
     * To create an on-ramp transaction, we need to create a transaction in the database and then return the transaction details to the client
     * @param userId 
     * @returns 
     */
    static async createOnRampTransaction(userId: string) {
        const transaction = await prisma.user.update({
            where: {
                id: userId
            },
            data: {
                credits: ON_RAMP_CREDIT_AMOUNT
            }
        })

        if (!transaction) {
            throw status(400, "Failed to create on-ramp transaction")
        }

        return transaction
    }
}