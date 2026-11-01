import { useState, useEffect } from 'react'
import axios from 'axios'

function Comments() {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchComments = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/comments')
      setComments(response.data)
    } catch (err) {
      console.error('Error fetching comments:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchComments()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Comments</h2>
          <p className="text-sm text-gray-500">User discussions and replies</p>
        </div>
        <span className="text-xs font-semibold bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full">
          Total: {comments.length}
        </span>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-16">
          <p className="text-gray-500 font-medium">Loading comments...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-400">#{comment.id}</span>
                  <span className="text-xs bg-indigo-50 text-indigo-600 font-medium px-2 py-0.5 rounded truncate max-w-[200px]">
                    {comment.email}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 text-base capitalize mb-2 line-clamp-1">
                  {comment.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {comment.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Comments
