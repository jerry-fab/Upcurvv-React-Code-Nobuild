import { useState, useEffect } from 'react'
import axios from 'axios'

function Albums() {
  const [albums, setAlbums] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchAlbums = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/albums')
      setAlbums(response.data)
    } catch (err) {
      console.error('Error fetching albums:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAlbums()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Albums</h2>
          <p className="text-sm text-gray-500">Photo collections and galleries</p>
        </div>
        <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
          Total: {albums.length}
        </span>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-16">
          <p className="text-gray-500 font-medium">Loading albums...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {albums.map((album) => (
            <div
              key={album.id}
              className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
                    Album #{album.id}
                  </span>
                  <span className="text-xs text-gray-400">User ID: {album.userId}</span>
                </div>
                <h3 className="font-medium text-gray-900 text-base capitalize line-clamp-2">
                  {album.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Albums
