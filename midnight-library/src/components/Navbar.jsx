import { BookOpen, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useAuth } from '../context/AuthContext'

const linkClass = ({ isActive }) =>
  `text-sm transition border-b-2 py-1 ${
    isActive ? 'border-violet-400 text-violet-300 font-semibold' : 'border-transparent text-slate-300 hover:text-white'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const links = [
    ['Home', '/'],
    ['Library', '/library'],
    ...(user ? [['Dashboard', '/dashboard'], ['My Notes', '/notes'], ['Profile', '/profile']] : []),
  ]

  async function handleLogout() {
    setOpen(false)
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090b16]/85 backdrop-blur-xl">
      <div className="page-shell flex h-[76px] items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
            <BookOpen size={21} />
          </span>
          <span>
            <span className="font-display block text-lg font-semibold tracking-wide">Campus Workspace</span>
            <span className="block text-[10px] uppercase tracking-[.24em] text-slate-500">with Midnight Library</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} end={path === '/'} className={linkClass}>{label}</NavLink>
          ))}
          {user ? (
            <>
              <span className="hidden max-w-[200px] truncate text-xs text-slate-400 lg:block" title={user.email}>{user.email}</span>
              <Button variant="outline" onClick={handleLogout}><LogOut /> Sign out</Button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>Sign in</NavLink>
              <Link to="/register"><Button>Register</Button></Link>
            </>
          )}
        </nav>

        <button className="text-slate-200 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="glass border-t border-white/10 px-5 py-5 md:hidden" aria-label="Mobile navigation">
          <div className="page-shell flex flex-col gap-4">
            {user && <p className="break-all text-xs text-slate-400">Signed in as {user.email}</p>}
            {links.map(([label, path]) => (
              <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)} className={linkClass}>{label}</NavLink>
            ))}
            {user ? (
              <Button variant="outline" className="w-fit" onClick={handleLogout}><LogOut /> Sign out</Button>
            ) : (
              <>
                <NavLink to="/login" onClick={() => setOpen(false)} className={linkClass}>Sign in</NavLink>
                <NavLink to="/register" onClick={() => setOpen(false)} className={linkClass}>Register</NavLink>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
