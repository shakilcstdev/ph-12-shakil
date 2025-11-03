import React from 'react'
import { Link } from 'react-router-dom'

/**
 * Props: { post }
 * Fields used: title, description, authorName, authorImage, tags, upVote, downVote, createdAt, _id
 */

export default function PostCard({ post }) {
  const { _id, title, description, authorName, authorImage, tags, upVote, downVote, createdAt } = post

  const votes = (upVote || 0) - (downVote || 0)

  return (
    <div className="border rounded-xl p-4 bg-white shadow-sm hover:shadow-md transition">
      <div className="flex items-center gap-2 mb-2">
        <img src={authorImage} alt="author" className="w-8 h-8 rounded-full object-cover" />
        <span className="text-sm text-gray-700">{authorName}</span>
        <span className="text-xs text-gray-400 ml-auto">{new Date(createdAt).toLocaleDateString()}</span>
      </div>

      <Link to={`/post/${_id}`} className="block">
        <h3 className="text-lg font-semibold text-indigo-700 hover:underline">{title}</h3>
        <p className="text-sm text-gray-700 mt-1">{description.slice(0, 120)}{description.length > 120 && '...'}</p>
      </Link>

      <div className="flex justify-between items-center mt-3">
        <div className="flex flex-wrap gap-2 text-xs">
          {tags?.map((tag, i) => (
            <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full">#{tag}</span>
          ))}
        </div>
        <div className="text-sm text-gray-600">👍 {votes}</div>
      </div>
    </div>
  )
}
