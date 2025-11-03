import React, { useState } from 'react'
import axios from '../../api/axiosInstance'

export default function MakeAnnouncement() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/admin/announcement', { title, description })
      alert('Announcement posted!')
      setTitle('')
      setDescription('')
    } catch (err) {
      console.error(err)
      alert('Failed to post announcement')
    }
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Make Announcement</h2>
      <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
        <input 
          type="text" 
          placeholder="Title" 
          value={title} 
          onChange={e => setTitle(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
        <textarea 
          placeholder="Description" 
          value={description} 
          onChange={e => setDescription(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
          Post Announcement
        </button>
      </form>
    </div>
  )
}
