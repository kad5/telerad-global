import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/")({
  component: () => (
    <div className="flex h-screen flex-col items-center justify-center gap-4">
      <h1>Welcome to Telerad Global</h1>
    </div>
  ),
})
