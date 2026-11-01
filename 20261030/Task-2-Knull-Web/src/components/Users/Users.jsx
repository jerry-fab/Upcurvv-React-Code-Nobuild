import { useState, useEffect } from 'react'
import axios from 'axios'

function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchUsers = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users')
      setUsers(response.data)
    } catch (err) {
      console.error('Error fetching users:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Users</h2>
          <p className="text-sm text-gray-500">Comprehensive member profiles with full JSON data</p>
        </div>
        <span className="text-xs font-semibold bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
          Total: {users.length}
        </span>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-16">
          <p className="text-gray-500 font-medium">Loading user profiles...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div
              key={user.id}
              className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              {/* Profile Header */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-lg shadow-xs">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 leading-tight text-base">{user.name}</h3>
                      <p className="text-xs text-purple-600 font-medium">@{user.username}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md">
                    ID #{user.id}
                  </span>
                </div>

                {/* Contact Information */}
                <div className="space-y-1.5 text-xs text-gray-600 border-t border-gray-100 pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Email:</span>
                    <a href={`mailto:${user.email}`} className="font-medium text-blue-600 hover:underline">
                      {user.email}
                    </a>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Phone:</span>
                    <span className="font-medium text-gray-800">{user.phone}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Website:</span>
                    <a
                      href={`https://${user.website}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-purple-600 hover:underline"
                    >
                      {user.website}
                    </a>
                  </div>
                </div>

                {/* Complete Address Section */}
                <div className="mt-4 border-t border-gray-100 pt-3">
                  <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Address</h4>
                  <div className="bg-gray-50 p-2.5 rounded-lg text-xs space-y-1 text-gray-600">
                    <p>
                      <span className="font-medium text-gray-800">Street &amp; Suite: </span>
                      {user.address?.suite}, {user.address?.street}
                    </p>
                    <p>
                      <span className="font-medium text-gray-800">City &amp; Zip: </span>
                      {user.address?.city} - {user.address?.zipcode}
                    </p>
                    <p className="text-[11px] text-gray-500 pt-1 border-t border-gray-200">
                      <span className="font-medium text-gray-700">Geo Coordinates: </span>
                      Lat: {user.address?.geo?.lat}, Lng: {user.address?.geo?.lng}
                    </p>
                  </div>
                </div>

                {/* Complete Company Section */}
                <div className="mt-4 border-t border-gray-100 pt-3">
                  <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Company</h4>
                  <div className="bg-purple-50/50 border border-purple-100 p-2.5 rounded-lg text-xs space-y-1.5">
                    <p className="font-semibold text-gray-900">{user.company?.name}</p>
                    <p className="italic text-gray-600 text-[11px]">
                      &ldquo;{user.company?.catchPhrase}&rdquo;
                    </p>
                    <p className="text-[11px] text-purple-700 font-medium">
                      <span className="text-gray-500 font-normal">BS: </span>
                      {user.company?.bs}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Users
