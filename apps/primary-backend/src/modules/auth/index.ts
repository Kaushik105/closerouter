// Controller (HTTP adapter) eg. routing, request validation
// You can define another Controller that is not tied with Elysia
import { Elysia } from 'elysia'
import { Auth } from './service'
import { AuthModel } from './model'
import { jwtPlugin } from '../../shared/jwt'
export const auth = new Elysia()
    .use(jwtPlugin)
    .post('/sign-in', async ({ body, status, jwt, cookie: { auth } }) => {
        const userId = await Auth.signIn({ email: body.email, password: body.password })

        const token = await jwt.sign({ userId })

        auth.set({
            value: token,
            httpOnly: true,
        })

        return status(200, {
            message: "Sign in successful",
            userId: userId
        })
    }, {
        body: AuthModel.signInBody,
        response: {
            200: AuthModel.signInResponse,
            400: AuthModel.signInInvalid
        }
    })
    .post('/sign-up', async ({ body, status, jwt, cookie: { auth } }) => {
        const userId = await Auth.signUp({
            email: body.email, password: body.password
        })

        const value = await jwt.sign({ userId })

        auth.set({
            value,
            httpOnly: true
        })

        return status(200, {
            message: "Sign up successful",
            userId
        })
    }, {
        body: AuthModel.signUpBody,
        response: {
            200: AuthModel.signUpResponse,
            400: AuthModel.signUpInvalid
        }
    })
    .get('/logout', async ({ status, cookie: { auth } }) => {
        auth.set({
            value: "",
            httpOnly: true,
            expires: new Date(0)
        })

        return status(200, {
            message: "Logged out successfully"
        })
    }, {
        response: {
            200: AuthModel.logoutResponse
        }
    })  