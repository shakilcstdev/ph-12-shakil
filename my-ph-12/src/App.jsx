import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Join from './pages/Join'
import PostDetails from './pages/PostDetails'
import DashboardLayout from './pages/Dashboard/DashboardLayout'
import Membership from './pages/Membership'
import AdminLayout from './pages/Admin/AdminLayout'
import { useAuth } from './hooks/useAuth'


function PrivateRoute({ children }) {
const { user, loading } = useAuth()
if (loading) return <div className="p-6">Loading...</div>
return user ? children : <Navigate to="/join" replace />
}


function AdminRoute({ children }) {
const { user, loading } = useAuth()
if (loading) return <div className="p-6">Loading...</div>
// rudimentary admin check: server should set custom claim or role
const isAdmin = user?.email === import.meta.env.VITE_ADMIN_EMAIL
return isAdmin ? children : <Navigate to="/" replace />
}


export default function App() {
return (
<div className="min-h-screen bg-gray-50">
<Navbar />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/join" element={<Join />} />
<Route path="/post/:id" element={<PostDetails />} />
<Route path="/membership" element={<PrivateRoute><Membership /></PrivateRoute>} />


<Route path="/dashboard/*" element={<PrivateRoute><DashboardLayout /></PrivateRoute>} />
<Route path="/admin/*" element={<AdminRoute><AdminLayout /></AdminRoute>} />
</Routes>
</div>
)
}