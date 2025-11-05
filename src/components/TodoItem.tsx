import { useEffect, useRef, useState } from 'react'
import { Todo } from '../types'

type Props = {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, title: string) => void
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing) inputRef.current?.focus()
  }, [isEditing])

  function startEdit() {
    setDraft(todo.title)
    setIsEditing(true)
  }

  function submitEdit() {
    const trimmed = draft.trim()
    if (trimmed && trimmed !== todo.title) onEdit(todo.id, trimmed)
    setIsEditing(false)
  }

  function cancelEdit() {
    setDraft(todo.title)
    setIsEditing(false)
  }

  return (
    <li className="item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Снять отметку' : 'Отметить выполненной'}
      />

      {isEditing ? (
        <input
          ref={inputRef}
          className="title"
          type="text"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onBlur={submitEdit}
          onKeyDown={e => {
            if (e.key === 'Enter') submitEdit()
            if (e.key === 'Escape') cancelEdit()
          }}
          aria-label="Редактировать текст задачи"
        />
      ) : (
        <span
          className={`title ${todo.completed ? 'completed' : ''}`}
          onDoubleClick={startEdit}
          title="Двойной клик — редактировать"
        >
          {todo.title}
        </span>
      )}

      {isEditing ? (
        <>
          <button onClick={submitEdit} aria-label="Сохранить">Сохранить</button>
          <button onClick={cancelEdit} aria-label="Отменить">Отменить</button>
        </>
      ) : (
        <button onClick={startEdit} aria-label="Редактировать задачу">Редактировать</button>
      )}

      <button onClick={() => onDelete(todo.id)} aria-label="Удалить задачу">Удалить</button>
    </li>
  )
}



