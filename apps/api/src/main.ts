// Hono entry point — Improvement 6a. Mounts the oRPC router at /rpc.

import { serve } from "@hono/node-server"
import { RPCHandler } from "@orpc/server/fetch"
import { Hono } from "hono"
import { env } from "./infrastructure/config/env"
import { router } from "./presentation/orpc/router"

const handler = new RPCHandler(router)

const app = new Hono()

app.use("/rpc/*", async (c, next) => {
  const { matched, response } = await handler.handle(c.req.raw, { prefix: "/rpc" })
  if (matched) return c.newResponse(response.body, response)
  await next()
})

serve({ fetch: app.fetch, port: env.PORT }, (info) => {
  console.log(`api listening on http://localhost:${info.port}`)
})
