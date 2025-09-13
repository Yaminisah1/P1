import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/endpoint', label: 'Endpoint' },
  { to: '/network', label: 'Network' },
  { to: '/cloud', label: 'Cloud' },
  { to: '/compliance', label: 'Compliance' },
  { to: '/demo', label: 'Demo' },
  { to: '/about', label: 'About' }
]

export default function Navbar() {
  return (
    <header className="bg-white border-b">
      <div className="container-centered flex items-center justify-between h-16">
        <Link to="/" className="font-semibold text-lg">Osto.one</Link>
        <nav className="hidden md:flex gap-6">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} className={({isActive}) => isActive ? 'text-osto-500 font-medium' : 'text-slate-600'}>{l.label}</NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/demo" className="px-3 py-1 rounded bg-osto-500 text-white text-sm">Request Demo</Link>
        </div>
      </div>
    </header>
  )
}
