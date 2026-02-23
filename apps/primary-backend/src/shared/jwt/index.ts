import Elysia from "elysia";
import { jwt } from "@elysiajs/jwt";

export const jwtPlugin = new Elysia({ name: "jwt.plugin" })
    .use(jwt({
        name: "jwt",
        secret: process.env.JWT_SECRET!,
        exp: "1d"
    }))

export const authGuard = new Elysia({ name: "auth.guard" })
    .use(jwtPlugin)
    .resolve({ as: "scoped" }, async ({ jwt, cookie: { auth }, status }) => {
        const session = await jwt.verify(auth.value as string)
        if (!session) throw status(401, "Unauthorized")
        return { userId: session.userId as string }
    })
