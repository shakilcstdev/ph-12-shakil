import React from 'react'
import { Outlet, NavLink } from 'react-router-dom'

export default function AdminDashboard() {
  return (
    <div className="flex max-w-6xl mx-auto mt-6 min-h-screen">
      {/* Sidebar */}
      <nav className="w-64 border-r p-4 space-y-4">
        <h2 className="text-xl font-bold mb-4">Admin Dashboard</h2>
        <NavLink to="/admin/users" className={({ isActive }) => isActive ? 'font-bold text-indigo-600' : ''}>
          Manage Users
        </NavLink>
        <NavLink to="/admin/reports" className={({ isActive }) => isActive ? 'font-bold text-indigo-600' : ''}>
          Reported Comments
        </NavLink>
        <NavLink to="/admin/announcement" className={({ isActive }) => isActive ? 'font-bold text-indigo-600' : ''}>
          Make Announcement
        </NavLink>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-4">
        <Outlet />
      </main>
    </div>
  )
}
