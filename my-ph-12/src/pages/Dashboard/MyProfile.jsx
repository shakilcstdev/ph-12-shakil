import React, { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import axios from '../../api/axiosInstance'

export default function MyProfile() {
  const { user } = useAuth()
  const qc = useQueryClient()
  const [editing, setEditing] = useState(false)
  const [aboutText, setAboutText] = useState('')

  // fetch user extra info from server (badges, recent posts, isMember, about)
  const { data, isLoading } = useQuery(['myProfile'], async () => {
    const res = await axios.get('/users/me') // expects { user: {...}, recentPosts: [...], isMember: boolean, about: '' }
    return res.data
  }, { enabled: !!user })

  const info = data?.user || {}
  const recentPosts = data?.recentPosts || []

  // start edit
  const startEdit = () => {
    setAboutText(data?.about || '')
    setEditing(true)
  }

  const cancelEdit = () => {
    setEditing(false)
    setAboutText('')
  }

  const saveAbout = async () => {
    try {
      await axios.put('/users/me/about', { about: aboutText })
      // refetch profile
      qc.invalidateQueries(['myProfile'])
      setEditing(false)
    } catch (err) {
      console.error(err)
      alert('Failed to save.')
    }
  }

  if (isLoading) return <div className="p-6">Loading profile...</div>

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex items-start gap-6">
        <img src={user?.photoURL} alt="me" className="w-24 h-24 rounded-full object-cover" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">{user?.displayName || info?.name || 'Unnamed'}</h2>
              <div className="text-sm text-gray-500">{user?.email}</div>
            </div>

            <div className="text-right">
              <div className="text-sm">Badges</div>
              <div className="mt-1">
                {info?.isMember ? (
                  <span className="px-2 py-1 rounded bg-yellow-300 text-sm">Gold</span>
                ) : (
                  <span className="px-2 py-1 rounded bg-gray-200 text-sm">Bronze</span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-4">
            <h3 className="font-semibold">About Me</h3>

            {!editing ? (
              <div className="mt-2">
                <p className="text-sm text-gray-700">
                  {data?.about ? data.about : <span className="text-gray-400">No \"About Me\" yet. Add one!</span>}
                </p>

                <div className="mt-3">
                  <button onClick={startEdit} className="btn mr-2">Edit</button>
                </div>
              </div>
            ) : (
              <div className="mt-2">
                <textarea
                  value={aboutText}
