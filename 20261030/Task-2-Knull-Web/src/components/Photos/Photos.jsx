import { useState, useEffect } from 'react'
import axios from 'axios'

function Photos() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchPhotos = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/photos')
      setPhotos(response.data.slice(0, 60))
    } catch (err) {
      console.error('Error fetching photos:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPhotos()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Photos</h2>
          <p className="text-sm text-gray-500">Image catalog (showing first 60)</p>
        </div>
        <span className="text-xs font-semibold bg-pink-100 text-pink-800 px-3 py-1 rounded-full">
          Displaying: {photos.length}
        </span>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-16">
          <p className="text-gray-500 font-medium">Loading photos...</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col"
            >
              <img
                src={photo.thumbnailUrl}
                alt={photo.title}
                loading="lazy"
                className="w-full h-36 object-cover bg-gray-100"
              />
              <div className="p-3 flex-1 flex flex-col justify-between">
                <p className="text-xs text-gray-700 capitalize line-clamp-2 mb-2 font-medium">
                  {photo.title}
                </p>
                <div className="flex justify-between items-center text-[10px] text-gray-400">
                  <span>Photo #{photo.id}</span>
                  <span>Album #{photo.albumId}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Photos
