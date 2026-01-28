import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { orpc } from '../lib/orpc'
import logo from '../logo.svg'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  const {
    data: user,
    isLoading,
    error,
  } = useQuery<{ name: string; email: string }>(
    orpc.user.get.queryOptions({
      input: { id: '1' },
    }),
  )

  return (
    <div className="text-center">
      <header className="min-h-screen flex flex-col items-center justify-center bg-[#282c34] text-white text-[calc(10px+2vmin)]">
        <img
          src={logo}
          className="h-[40vmin] pointer-events-none animate-[spin_20s_linear_infinite]"
          alt="logo"
        />

        <div className="my-8 p-4 border border-gray-500 rounded-lg">
          <h2 className="text-2xl mb-4">oRPC Example</h2>
          {isLoading && <p>Loading user...</p>}
          {error && <p className="text-red-500">Error: {error.message}</p>}
          {user && (
            <div>
              <p>Name: {user.name}</p>
              <p>Email: {user.email}</p>
            </div>
          )}
        </div>

        <p>
          Edit <code>src/routes/index.tsx</code> and save to reload.
        </p>
        <div className="flex gap-4 mt-4">
          <a
            className="text-[#61dafb] hover:underline"
            href="https://reactjs.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn React
          </a>
          <a
            className="text-[#61dafb] hover:underline"
            href="https://tanstack.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn TanStack
          </a>
          <a
            className="text-[#61dafb] hover:underline"
            href="https://orpc.dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn oRPC
          </a>
        </div>
      </header>
    </div>
  )
}
