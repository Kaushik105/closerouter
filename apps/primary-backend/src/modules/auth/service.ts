import { status } from "elysia";
import { AuthModel } from "./model";
import { prisma } from "@repo/db"


export abstract class Auth {
    static async signUp({ email, password }: AuthModel["signUpBody"]) {

        const userExists = await prisma.user.findFirst({
            where: {
                email
            }
        })

        if (userExists) {
            throw status(400, "Email already exists")
        }

        const hashedPassword = await Bun.password.hash(password);
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword
            }
        })

        return user.id
    }

    static async signIn({ email, password }: AuthModel["signInBody"]) {
        const user = await prisma.user.findFirst({
            where: {
                email,
            }
        })

        if (!user) {
            throw status(400, "Invalid email or password")
        }

        if (!await Bun.password.verify(password, user?.password)) {
            throw status(400, "Invalid email or password")
        }

        return user.id
    }
}
