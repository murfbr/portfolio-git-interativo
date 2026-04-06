import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollProgress } from './ScrollProgress'

export default function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <ScrollProgress />
      <Header />
      <main className="flex-1 w-full animate-fade-in">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
