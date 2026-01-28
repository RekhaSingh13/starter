import { createTanstackQueryUtils } from '@orpc/tanstack-query'
import { createORPCClient, onError } from '@orpc/client'
import { RPCLink } from '@orpc/client/fetch'
import type { ContractRouterClient } from '@orpc/contract'
import type { AppRouter } from '@repo/contract'

const link = new RPCLink({
  url: 'http://localhost:4000/rpc',
  interceptors: [
    onError((error: unknown) => {
      if (error instanceof Error) {
        if (
          error.name === 'AbortError' ||
          error.message.includes('signal is aborted')
        ) {
          return
        }
      }
      console.error('oRPC Error:', error)
    }),
  ],
})

export const orpcClient: ContractRouterClient<AppRouter> =
  createORPCClient(link)

export const orpc = createTanstackQueryUtils(orpcClient)
