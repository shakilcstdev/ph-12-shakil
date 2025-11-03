import React, { useState } from 'react'
import axios from '../../api/axiosInstance'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../../hooks/useAuth'

/**
 * Features:
 * - Lists user's posts in a table
 * - Shows truncated comment text & Read More modal for long descriptions
 * - Delete post
 * - Toggle visibility (public/private)
 * - Link to post comments page (client route /post/:id)
 */

export default function MyPosts() {
  const { user } = useAuth()
  const qc = useQueryClient()
  const [readMoreText, setReadMoreText] = useState(null)

  const { data, isLoading } = useQuery(['myPosts', user?.email], async () => {
    const res = await axios.get(`/posts/user?email=${user?.email}`)
    // server returns { posts: [ ... ] }
    return res.data
  }, { enabled: !!user })

  if (isLoading) return <div className="p-4">Loading your posts...</div>

  const posts = data?.posts || []

  const deletePost = async (id) => {
    if (!confirm('Are you sure to delete this post?')) return
    try {
      await axios.delete(`/posts/${id}`)
      qc.invalidateQueries(['myPosts', user?.email])
      qc.invalidateQueries(['posts'])
    } catch (err) {
      console.error(err)
      alert('Delete failed')
    }
  }

  const toggleVisibility = async (post) => {
    try {
      const newVis = post.visibility === 'private' ? 'public' : 'private'
      await axios.patch(`/posts/${post._id}/visibility`, { visibility: newVis })
      qc.invalidateQueries(['myPosts', user?.email])
      qc.invalidateQueries(['posts'])
    } catch (err) {
      console.error(err)
      alert('Failed to change visibility')
    }
  }

  const shortText = (t = '') => (t.length > 20 ? t.slice(0, 20) + '...' : t)

  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="font-semibold mb-4">My Posts</h3>

      {posts.length === 0 ? (
        <div>No posts yet. <a href="/dashboard/add" className="text-indigo-600 hover:underline">Create one</a></div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="text-left">
                <th className="py-2">Title</th>
                <th>Description</th>
                <th>Votes</th>
                <th>Comments</th>
                <th>Visibility</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map(p => (
                <tr key={p._id} className="border-t align-top">
                  <td className="py-2">{p.title}</td>
                  <td>
                    <div>
                      {shortText(p.description)}
                      {p.description?.length > 20 && (
                        <button onClick={() => setReadMoreText(p.description)} className="ml-2 text-indigo-600 text-sm">Read More</button>
                      )}
                    </div>
                  </td>
                  <td>{(p.upVote || 0) - (p.downVote || 0)}</td>
                  <td>{p.commentsCount || 0}</td>
                  <td>
                    <span className="mr-2">{p.visibility === 'private' ? 'Only Me' : 'Public'}</span>
                    <button onClick={() => toggleVisibility(p)} className="text-sm px-2 py-1 border rounded">{p.visibility === 'private' ? 'Make Public' : 'Make Private'}</button>
                  </td>
                  <td>
                    <a className="mr-3 text-indigo-600" href={`/post/${p._id}`}>View</a>
                    <button className="mr-2 text-red-600" onClick={() => deletePost(p._id)}>Delete</button>
                    <a className="text-gray-600" href={`/dashboard/comments/${p._id}`}>Comments</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Read More modal */}
      {readMoreText && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white p-6 rounded max-w-lg w-full">
            <h4 className="font-semibold mb-3">Full Description</h4>
            <p className="text-sm text-gray-700 whitespace-pre-wrap">{readMoreText}</p>
            <div className="mt-4 text-right">
              <button onClick={() => setReadMoreText(null)} className="px-3 py-1 border rounded">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
