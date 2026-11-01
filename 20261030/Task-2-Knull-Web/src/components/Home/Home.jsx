import { useState } from 'react'
import Posts from '../Posts/Posts'
import Comments from '../Comments/Comments'
import Albums from '../Albums/Albums'
import Photos from '../Photos/Photos'
import Todos from '../Todos/Todos'
import Users from '../Users/Users'

function Home() {
  const [activeMenu, setActiveMenu] = useState('posts')

  // Simple switch-case logic to render the selected component
  const renderComponent = () => {
    switch (activeMenu) {
      case 'posts':
        return <Posts />
      case 'comments':
        return <Comments />
      case 'albums':
        return <Albums />
      case 'photos':
        return <Photos />
      case 'todos':
        return <Todos />
      case 'users':
        return <Users />
      default:
        return <Posts />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      {/* Simple Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <h1 className="text-xl font-bold text-gray-900">
            Knull<span className="text-blue-600">Web</span>
          </h1>

          {/* Menu Buttons */}
          <nav className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveMenu('posts')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition cursor-pointer ${
                activeMenu === 'posts'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Posts
            </button>

            <button
              onClick={() => setActiveMenu('comments')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition cursor-pointer ${
                activeMenu === 'comments'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Comments
            </button>

            <button
              onClick={() => setActiveMenu('albums')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition cursor-pointer ${
                activeMenu === 'albums'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Albums
            </button>

            <button
              onClick={() => setActiveMenu('photos')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition cursor-pointer ${
                activeMenu === 'photos'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Photos
            </button>

            <button
              onClick={() => setActiveMenu('todos')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition cursor-pointer ${
                activeMenu === 'todos'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Todos
            </button>

            <button
              onClick={() => setActiveMenu('users')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition cursor-pointer ${
                activeMenu === 'users'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Users
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area: Calls switch-case function */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
        {renderComponent()}
      </main>

      <footer className="bg-white border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        JSONPlaceholder API Consumer &bull; React &amp; Tailwind CSS
      </footer>
    </div>
  )
}

export default Home
