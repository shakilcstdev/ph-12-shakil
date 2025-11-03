import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from '../api/axiosInstance'
import PostCard from '../components/PostCard'
import Pagination from '../components/Pagination'


const fetchPosts = async ({ queryKey }) => {
const [_key, { page, sortByPopularity, search }] = queryKey
const params = { page, limit: 5 }
if (sortByPopularity) params.sort = 'popularity'
if (search) params.search = search
const { data } = await axios.get('/posts', { params })
return data
}


export default function Home() {
const [page, setPage] = useState(1)
const [search, setSearch] = useState('')
const [sortByPopularity, setSortByPopularity] = useState(false)


const { data, isLoading } = useQuery(['posts', { page, sortByPopularity, search }], fetchPosts, {
keepPreviousData: true
})


return (
<div className="container mx-auto px-4 py-6">
<header className="mb-6">
<div className="bg-indigo-600 text-white p-6 rounded-lg">
<h1 className="text-2xl">Welcome to MERN Forum</h1>
<div className="mt-4 flex gap-2">
<input value={search} onChange={e => setSearch(e.target.value)} className="p-2 rounded text-black" placeholder="Search by tag..." />
<button onClick={() => setPage(1)} className="btn">Search</button>
<button onClick={() => setSortByPopularity(s => !s)} className="btn">Sort by Popularity</button>
</div>
</div>
</header>


<section>
{isLoading ? <div>Loading posts...</div> : (
<div className="grid gap-4">
{data?.posts?.map(p => <PostCard key={p._id} post={p} />)}
</div>
)}


<Pagination current={page} totalPages={data?.totalPages || 1} onPage={setPage} />
</section>
</div>
)
}