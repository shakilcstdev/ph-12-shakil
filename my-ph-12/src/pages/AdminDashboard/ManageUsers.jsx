import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from '../../api/axiosInstance'

export default function ManageUsers() {
  const [search, setSearch] = useState('')
  
  const { data, isLoading, refetch } = useQuery(['users', search], async () => {
    const res = await axios.get(`/admin/users?search=${search}`)
    return res.data
  })

  const handleMakeAdmin = async (userId) => {
    try {
      await axios.patch(`/admin/users/${userId}/make-admin`)
      alert('User promoted to admin!')
      refetch()
    } catch (err) {
      console.error(err)
      alert('Failed to make admin')
    }
  }

  if (isLoading) return <p>Loading...</p>

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Manage Users</h2>
      <input 
        type="text" 
        placeholder="Search by name" 
        value={search} 
        onChange={e => setSearch(e.target.value)} 
        className="border p-2 rounded mb-4 w-full"
      />
      <table className="w-full border-collapse border">
        <thead>
          <tr className="border-b">
            <th className="p-2 border-r">Name</th>
            <th className="p-2 border-r">Email</th>
            <th className="p-2 border-r">Subscription</th>
            <th className="p-2 border-r">Admin</th>
          </tr>
        </thead>
        <tbody>
          {data && data.map(user => (
            <tr key={user._id} className="border-b">
              <td className="p-2 border-r">{user.name}</td>
              <td className="p-2 border-r">{user.email}</td>
              <td className="p-2 border-r">{user.subscription ? 'Gold' : 'Free'}</td>
              <td className="p-2 border-r">
                {!user.isAdmin && (
                  <button 
                    onClick={() => handleMakeAdmin(user._id)} 
                    className="px-2 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                  >
                    Make Admin
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
