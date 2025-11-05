import { useEffect, useMemo, useState } from 'react'
import { Filter, Todo } from './types'
import { TodoForm } from './components/TodoForm'
import { TodoList } from './components/TodoList'

const STORAGE_KEY = 'todos:v1'

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Todo[]) : []
  } catch {
    return []
  }
}

function saveTodos(todos: Todo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(() => loadTodos())
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => { saveTodos(todos) }, [todos])

  const visibleTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(t => !t.completed)
      case 'completed':
        return todos.filter(t => t.completed)
      default:
        return todos
    }
  }, [todos, filter])

  function addTodo(title: string) {
    const trimmed = title.trim()
    if (!trimmed) return
    const todo: Todo = { id: crypto.randomUUID(), title: trimmed, completed: false }
    setTodos(prev => [todo, ...prev])
  }

  function toggleTodo(id: string) {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  function deleteTodo(id: string) {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  const activeCount = useMemo(() => todos.filter(t => !t.completed).length, [todos])

  function editTodo(id: string, title: string) {
    const trimmed = title.trim()
    if (!trimmed) return
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, title: trimmed } : t)))
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Список задач</h1>

        <TodoForm onAdd={addTodo} />

        <div className="toolbar" style={{ marginTop: 12 }}>
          <span className="muted">Фильтр:</span>
          {(['all', 'active', 'completed'] as const).map(f => (
            <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f === 'all' ? 'Все' : f === 'active' ? 'Активные' : 'Выполненные'}
            </button>
          ))}
        </div>

        <ul className="list">
          <TodoList
            todos={visibleTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </ul>

        <div className="muted" style={{ marginTop: 12 }}>
          Осталось {activeCount} задач
        </div>
      </div>
    </div>
  )
}



