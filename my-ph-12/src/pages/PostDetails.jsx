import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import axios from '../api/axiosInstance'
import { useAuth } from '../hooks/useAuth'
import CommentCard from '../components/CommentCard'

export default function PostDetails() {
  const { _id } = useParams()
  const { user } = useAuth()
  const qc = useQueryClient()
  const [commentText, setCommentText] = useState('')

  // fetch post details including comments
  const { data, isLoading } = useQuery(['post', _id], async () => {
    const res = await axios.get(`/posts/${_id}`)
    // server returns { post: {...}, comments: [...] }
    return res.data
  })

  if (isLoading) return <div className="p-4">Loading post...</div>

  const { post, comments } = data
  const votes = (post.upVote || 0) - (post.downVote || 0)

  const handleVote = async (type) => {
    if (!user) return alert('Login first to vote!')
    try {
      await axios.post(`/posts/${_id}/vote`, { type }) // type: 'upvote'|'downvote'
      qc.invalidateQueries(['post', _id])
      qc.invalidateQueries(['posts'])
    } catch (err) {
      console.error(err)
      alert('Vote failed')
    }
  }

  const handleComment = async () => {
    if (!user) return alert('Login first to comment!')
    if (!commentText.trim()) return
    try {
      await axios.post(`/comments/${_id}`, {
        text: commentText,
        userEmail: user.email,
        userName: user.displayName,
        userImage: user.photoURL
      })
      setCommentText('')
      qc.invalidateQueries(['post', _id])
    } catch (err) {
      console.error(err)
      alert('Comment failed')
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      {/* Post Header */}
      <div className="border rounded-xl p-4 bg-white shadow">
        <div className="flex items-center gap-3 mb-3">
          <img src={post.authorImage} alt="author" className="w-10 h-10 rounded-full object-cover" />
          <div>
            <p className="text-sm font-semibold">{post.authorName}</p>
            <p className="text-xs text-gray-400">{new Date(post.createdAt).toLocaleString()}</p>
          </div>
        </div>

        <h2 className="text-xl font-bold text-indigo-700 mb-2">{post.title}</h2>
        <p className="text-gray-700">{post.description}</p>

        <div className="flex flex-wrap gap-2 mt-3">
