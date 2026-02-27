import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  const linkClass = ({ isActive }) =>
    isActive
      ? 'text-slate-900 font-medium'
      : 'text-slate-500 hover:text-slate-900 transition-colors'

  return (
    <div className="flex min-h-screen flex-col bg-white">

      <nav className="sticky top-0 z-10 border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur-sm">
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <NavLink to="/" className="text-base font-semibold tracking-tight text-slate-900">
            Liam Nelligan
          </NavLink>
          <div className="flex gap-6 text-sm">
            <NavLink to="/" end className={linkClass}>Home</NavLink>
            <NavLink to="/contact" className={linkClass}>Contact</NavLink>
            <NavLink to="/pictures" className={linkClass}>Pictures</NavLink>
          </div>
        </div>
      </nav>

      <div className="flex-1">
        <Outlet />
      </div>

      <footer className="border-t border-slate-100 px-6 py-8 text-center text-sm text-slate-400">
        <p>© {new Date().getFullYear()} Liam Nelligan</p>
      </footer>

    </div>
  )
}
