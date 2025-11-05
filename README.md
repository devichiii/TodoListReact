# Todo List (React + TypeScript + Vite)

П«Список задач» с добавлением, отметкой выполнения, удалением, фильтрами и сохранением в localStorage

## Установка

```bash
npm install
```

## Запуск разработки

```bash
npm run dev
```

## Сборка продакшн

```bash
npm run build
npm run preview
```

## Структура

- `src/App.tsx` — состояние задач, сохранение в `localStorage`, фильтры
- `src/components/TodoForm.tsx` — форма добавления
- `src/components/TodoList.tsx` — список задач
- `src/components/TodoItem.tsx` — элемент списка (чекбокс + удаление)
- `src/types.ts` — типы `Todo` и `Filter`


