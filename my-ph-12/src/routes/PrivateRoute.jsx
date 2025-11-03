import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function PrivateRoute({ children, adminOnly = false }) {
  const { user } = useAuth()

  // যদি লগইন না করে
  if (!user) return <Navigate to="/join" />

  // যদি শুধুমাত্র অ্যাডমিন রুট, কিন্তু ব্যবহারকারী অ্যাডমিন না
  if (adminOnly && !user.isAdmin) return <Navigate to="/" />

  // সব ঠিক থাকলে রেন্ডার
  return children
}
