import React, { useState } from 'react'
import axios from '../api/axiosInstance'
import { useAuth } from '../hooks/useAuth'
import { useQueryClient } from '@tanstack/react-query'

export default function CommentCard({ comment, postId }) {
  const { user } = useAuth()
  const qc = useQueryClient()
  const [replyText, setReplyText] = useState('')
  const [showReply, setShowReply] = useState(false)

  const handleReply = async () => {
    if (!user) return alert('Login first to reply')
    if (!replyText.trim()) return
    try {
      await axios.post(`/comments/${comment._id}/reply`, {
        text: replyText,
        userEmail: user.email,
        userName: user.displayName,
        userImage: user.photoURL
      })
      setReplyText('')
      setShowReply(false)
      qc.invalidateQueries(['post', postId])
    } catch (err) {
      console.error(err)
      alert('Reply failed')
    }
  }

  return (
    <div className="border-t pt-3">
      <div className="flex items-start gap-3">
        <img src={comment.userImage} alt="user" className="w-8 h-8 rounded-full object-cover" />
        <div className="flex-1">
          <p className="text-sm font-semibold">{comment.userName}</p>
          <p className="text-sm text-gray-700">{comment.text}</p>

          {comment.replies?.map((r, i) => (
            <div key={i} className="ml-6 mt-2 p-2 border-l border-gray-200">
              <p className="text-sm font-semibold">{r.userName}</p>
              <p className="text-sm text-gray-700">{r.text}</p>
            </div>
          ))}

          {/* Reply Box */}
          {showReply ? (
            <div className="mt-2 flex flex-col gap-2">
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                rows={2}
                placeholder="Write a reply..."
                className="w-full p-2 border rounded"
              />
              <div className="flex gap-2">
                <button onClick={handleReply} className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700">Reply</button>
                <button onClick={() => setShowReply(false)} className="px-3 py-1 border rounded">Cancel</button>
              </div>
            </div>
          ) : user ? (
            <button onClick={() => setShowReply(true)} className="mt-1 text-xs text-indigo-600 hover:underline">Reply</button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
