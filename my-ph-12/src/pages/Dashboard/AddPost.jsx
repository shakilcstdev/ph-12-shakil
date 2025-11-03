import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import axios from '../../api/axiosInstance'
import { useAuth } from '../../hooks/useAuth'
import { useQueryClient } from '@tanstack/react-query'

/**
 * Behaviour:
 * - On mount check user post count via GET /posts/count?email=...
 * - If count >=5 and not member -> show Become a Member button and hide form
 * - Form fields: title, description, tags (comma separated)
 * - On submit POST /posts with necessary fields
 */

export default function AddPost() {
  const { user } = useAuth()
  const { register, handleSubmit, reset } = useForm()
  const [canPost, setCanPost] = useState(true)
  const [loadingCheck, setLoadingCheck] = useState(true)
  const qc = useQueryClient()

  useEffect(() => {
    const check = async () => {
      if (!user?.email) {
        setCanPost(false)
        setLoadingCheck(false)
        return
      }
      try {
        const res = await axios.get(`/posts/count?email=${user.email}`)
        // server returns { count: number, isMember: boolean }
        const cnt = res.data.count || 0
        const isMember = !!res.data.isMember
        setCanPost(cnt < 5 || isMember)
      } catch (err) {
        console.error(err)
        setCanPost(true) // fail-open so dev can continue
      } finally {
        setLoadingCheck(false)
      }
    }
    check()
  }, [user])

  const onSubmit = async (data) => {
    if (!user) return alert('Login first')
    try {
      const payload = {
        title: data.title,
        description: data.description,
        tags: (data.tags || '').split(',').map(t => t.trim()).filter(Boolean),
        authorEmail: user.email,
        authorName: user.displayName,
        authorImage: user.photoURL,
        upVote: 0,
        downVote: 0,
        visibility: data.visibility || 'public', // 'public' or 'private'
        createdAt: new Date().toISOString()
      }
      await axios.post('/posts', payload)
      alert('Post added successfully')
      reset()
      qc.invalidateQueries(['posts'])
      // optionally update my posts list
      window.location.href = '/dashboard/myposts'
    } catch (err) {
      console.error(err)
      alert('Failed to create post')
    }
  }

  if (loadingCheck) return <div className="p-4">Checking permissions...</div>

  if (!canPost) {
    return (
      <div className="bg-white p-6 rounded shadow">
        <h3 className="text-lg font-semibold mb-2">Posting limit reached</h3>
        <p className="mb-4">You have reached the free-user post limit (5 posts). Become a member to post more.</p>
        <a href="/membership" className="btn">Become a Member</a>
      </div>
    )
  }

  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="font-semibold mb-4">Add Post</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input {...register('title', { required: true })} placeholder="Post Title" className="w-full p-2 border rounded" />
        <textarea {...register('description', { required: true })} placeholder="Post Description" className="w-full p-2 border rounded" rows={6} />
        <input {...register('tags')} placeholder="Tags (comma separated). e.g. react, mongo, node" className="w-full p-2 border rounded" />
        <div>
          <label className="mr-3 text-sm">Visibility:</label>
          <select {...register('visibility')} className="p-2 border rounded">
            <option value="public">Public</option>
            <option value="private">Only Me (Private)</option>
          </select>
        </div>

        <div>
          <button className="btn">Submit Post</button>
        </div>
      </form>
    </div>
  )
}
