import { useState, useEffect } from 'react'
import axios from 'axios'

function Todos() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchTodos = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/todos')
      setTodos(response.data)
    } catch (err) {
      console.error('Error fetching todos:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Todos</h2>
          <p className="text-sm text-gray-500">Tasks and completion tracking</p>
        </div>
        <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-3 py-1 rounded-full">
          Total: {todos.length}
        </span>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-16">
          <p className="text-gray-500 font-medium">Loading tasks...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className={`p-4 rounded-xl border transition flex items-start gap-3 bg-white shadow-sm ${todo.completed ? 'border-emerald-200' : 'border-gray-200'
                }`}
            >
              <input
                type="checkbox"
                checked={todo.completed}
                readOnly
                className="mt-1 h-4 w-4 rounded text-blue-600 cursor-default"
              />
              <div className="flex-1">
                <p
                  className={`text-sm font-medium capitalize mb-2 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
                    }`}
                >
                  {todo.title}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">Task #{todo.id}</span>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${todo.completed
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                      }`}
                  >
                    {todo.completed ? 'Completed' : 'Pending'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Todos
