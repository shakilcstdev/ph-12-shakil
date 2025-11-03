import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import axios from '../api/axiosInstance'

export default function Join() {
  const [isRegister, setIsRegister] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (isRegister) {
        const res = await axios.post('/auth/register', form)
        login(res.data.user, res.data.token)
      } else {
        const res = await axios.post('/auth/login', { email: form.email, password: form.password })
        login(res.data.user, res.data.token)
      }
      navigate('/')
    } catch (err) {
      console.error(err)
      alert('Authentication failed')
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow">
      <h2 className="text-xl font-bold mb-4">{isRegister ? 'Register' : 'Login'}</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        {isRegister && (
          <input type="text" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full p-2 border rounded" />
        )}
        <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full p-2 border rounded" />
        <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="w-full p-2 border rounded" />
        <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded">{isRegister ? 'Register' : 'Login'}</button>
      </form>
      <p className="mt-3 text-sm text-gray-600">
        {isRegister ? 'Already have an account?' : "Don't have an account?"} 
        <button className="text-indigo-600 ml-1" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'Login' : 'Register'}
        </button>
      </p>
      {/* Optional: Social Login buttons */}
    </div>
  )
}
