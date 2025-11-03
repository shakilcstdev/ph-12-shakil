import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Navbar() {
  const { user, logout } = useAuth()

  const menuItems = (
    <>
      <li><NavLink to="/" className={({isActive}) => isActive ? 'text-indigo-600 font-semibold' : ''}>Home</NavLink></li>
      {user && <li><NavLink to="/dashboard" className={({isActive}) => isActive ? 'text-indigo-600 font-semibold' : ''}>Dashboard</NavLink></li>}
    </>
  )

  return (
    <div className="bg-white shadow sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-3">
        <Link to="/" className="text-xl font-bold text-indigo-700">ForumZone</Link>
        <ul className="hidden md:flex gap-6 items-center">{menuItems}</ul>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <img src={user.photoURL} alt="avatar" className="w-9 h-9 rounded-full object-cover border" />
              <span className="hidden sm:inline text-gray-700">{user.displayName?.split(' ')[0]}</span>
              <button
                onClick={logout}
                className="px-3 py-1 rounded bg-indigo-100 hover:bg-indigo-200 text-sm"
              >Logout</button>
            </>
          ) : (
            <Link
              to="/join"
              className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 text-sm"
            >
              Join
            </Link>
          )}
        </div>
      </div>

      {/* mobile */}
      <div className="md:hidden border-t">
        <ul className="flex justify-center gap-6 py-2">{menuItems}</ul>
      </div>
    </div>
  )
}
