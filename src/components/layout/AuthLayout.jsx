import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F3EC] px-4 py-6 md:px-6 md:py-8">
      <main className="flex w-full items-center justify-center">
        <Outlet />
      </main>
    </div>
  )
}
