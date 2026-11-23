import './App.css'
import Users from './components/Users/Users'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-6 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
          Users Portal
        </h1>
        <Users />
      </div>
    </div>
  )
}

export default App
