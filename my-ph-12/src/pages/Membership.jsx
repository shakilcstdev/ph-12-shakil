import React from 'react'
import { useAuth } from '../hooks/useAuth'
import axios from '../api/axiosInstance'

export default function Membership() {
  const { user, login } = useAuth()

  const handlePayment = async () => {
    try {
      // mock payment
      const res = await axios.post('/membership', { userEmail: user.email })
      alert('Payment successful! You are now a member.')
      login(res.data.user, res.data.token)
    } catch (err) {
      console.error(err)
      alert('Payment failed')
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow text-center">
      <h2 className="text-xl font-bold mb-4">Become a Gold Member</h2>
      <p className="mb-4">Pay $10 to get Gold Badge and unlimited posts</p>
      <button onClick={handlePayment} className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Pay Now</button>
    </div>
  )
}
