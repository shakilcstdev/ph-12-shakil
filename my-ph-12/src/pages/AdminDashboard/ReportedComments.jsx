import React from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from '../../api/axiosInstance'

export default function ReportedComments() {
  const { data, isLoading, refetch } = useQuery(['reports'], async () => {
    const res = await axios.get('/admin/reports')
    return res.data
  })

  const handleResolve = async (reportId) => {
    try {
      await axios.patch(`/admin/reports/${reportId}/resolve`)
      alert('Report resolved')
      refetch()
    } catch (err) {
      console.error(err)
      alert('Failed to resolve report')
    }
  }

  if (isLoading) return <p>Loading...</p>

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Reported Comments</h2>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="border-b">
            <th className="p-2 border-r">Post Title</th>
            <th className="p-2 border-r">Comment</th>
            <th className="p-2 border-r">Reported By</th>
            <th className="p-2 border-r">Action</th>
          </tr>
        </thead>
        <tbody>
          {data && data.map(report => (
            <tr key={report._id} className="border-b">
              <td className="p-2 border-r">{report.postTitle}</td>
              <td className="p-2 border-r">{report.comment}</td>
              <td className="p-2 border-r">{report.reportedBy}</td>
              <td className="p-2 border-r">
                <button 
                  onClick={() => handleResolve(report._id)}
                  className="px-2 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Resolve
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
