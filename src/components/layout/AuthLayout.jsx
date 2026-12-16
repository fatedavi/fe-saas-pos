import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface p-margin-desktop">
      <main className="flex w-full items-center justify-center py-space-xl">
        <Outlet />
      </main>
    </div>
  )
}
