import { FormEvent, useState } from 'react'

type Props = { onAdd: (title: string) => void }

export function TodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    onAdd(title)
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} className="row">
      <input
        type="text"
        placeholder="Новая задача..."
        value={title}
        onChange={e => setTitle(e.target.value)}
        aria-label="Введите текст задачи"
      />
      <button type="submit" className="primary">Добавить</button>
    </form>
  )
}



