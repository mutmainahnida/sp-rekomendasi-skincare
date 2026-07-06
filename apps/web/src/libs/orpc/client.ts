import { createORPCClient } from "@orpc/client"
import { RPCLink } from "@orpc/client/fetch"
import type { RouterClient } from "@orpc/server"
import type { AppRouter } from "../../../../api/src/index.ts"

const link = new RPCLink({ url: `${window.location.origin}/rpc` })

export const client: RouterClient<AppRouter> = createORPCClient(link)
