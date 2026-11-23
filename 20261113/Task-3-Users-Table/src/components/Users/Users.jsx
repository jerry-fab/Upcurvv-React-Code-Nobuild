import { useState, useEffect } from 'react'
import axios from 'axios'

function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users')
        setUsers(response.data)
      } catch (err) {
        console.error('Error fetching users:', err)
        setError('Failed to load users.')
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center py-16">
        <p className="text-gray-500 font-medium">Loading users...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
        {error}
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-700">
          <thead className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-600 uppercase tracking-wider">
            <tr>
              <th scope="col" className="px-5 py-3.5 text-center w-16">ID</th>
              <th scope="col" className="px-5 py-3.5">Name</th>
              <th scope="col" className="px-5 py-3.5">Username</th>
              <th scope="col" className="px-5 py-3.5">Email</th>
              <th scope="col" className="px-5 py-3.5">Phone</th>
              <th scope="col" className="px-5 py-3.5">Address</th>
              <th scope="col" className="px-5 py-3.5">Company</th>
              <th scope="col" className="px-5 py-3.5">Website</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50/80 transition-colors">
                <td className="px-5 py-3.5 text-center font-medium text-gray-500">
                  {user.id}
                </td>
                <td className="px-5 py-3.5 font-semibold text-gray-900">
                  {user.name}
                </td>
                <td className="px-5 py-3.5 text-gray-600">
                  @{user.username}
                </td>
                <td className="px-5 py-3.5">
                  <a href={`mailto:${user.email}`} className="text-blue-600 hover:underline">
                    {user.email}
                  </a>
                </td>
                <td className="px-5 py-3.5 text-gray-600">
                  {user.phone}
                </td>
                <td className="px-5 py-3.5 text-gray-600">
                  {user.address?.street}, {user.address?.suite}, {user.address?.city}
                </td>
                <td className="px-5 py-3.5 text-gray-600">
                  {user.company?.name}
                </td>
                <td className="px-5 py-3.5">
                  <a
                    href={`https://${user.website}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-purple-600 hover:underline"
                  >
                    {user.website}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Users
