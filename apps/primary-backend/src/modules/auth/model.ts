import { t, type UnwrapSchema } from "elysia";

export const AuthModel = {
    signUpBody: t.Object({
        email: t.String(),
        password: t.String()
    }),

    signUpResponse: t.Object({
        message: t.Literal("Sign up successful"),
        userId: t.String()
    }),

    signUpInvalid: t.Literal("Email already exists"),

    signInBody: t.Object({
        email: t.String(),
        password: t.String()
    }),

    signInResponse: t.Object({
        message: t.Literal("Sign in successful"),
        userId: t.String()
    }),

    signInInvalid: t.Literal("Invalid email or password"),

    logoutResponse: t.Object({
        message: t.Literal("Logged out successfully")
    })

} as const


export type AuthModel = {
    [k in keyof typeof AuthModel]: UnwrapSchema<typeof AuthModel[k]>
}