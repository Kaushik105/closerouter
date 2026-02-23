import { Elysia } from "elysia";
import { auth } from "./modules/auth"
import { model } from "./modules/models"
import { apiKey } from "./modules/apiKeys"
import { payment } from "./modules/payments"


const app = new Elysia()
  .use(auth)
  .use(model)
  .use(apiKey)
  .use(payment)
  .listen(3000)