import { useState, useEffect } from 'react'
import axios from 'axios'

function Posts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchPosts = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
      setPosts(response.data)
    } catch (err) {
      console.error('Error fetching posts:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Posts</h2>
          <p className="text-sm text-gray-500">List of published articles and updates</p>
        </div>
        <span className="text-xs font-semibold bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
          Total: {posts.length}
        </span>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-16">
          <p className="text-gray-500 font-medium">Loading posts...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded mb-2">
                  Post #{post.id}
                </span>
                <h3 className="font-semibold text-gray-900 text-base capitalize mb-2 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {post.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Posts
