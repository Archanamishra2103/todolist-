function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      <div
        className={`checkbox ${todo.done ? 'checked' : ''}`}
        onClick={() => onToggle(todo.id)}
      />
      <span
        className={`text ${todo.done ? 'done' : ''}`}
        onClick={() => onToggle(todo.id)}
      >
        {todo.text}
      </span>
      <button className="delete-btn" onClick={() => onDelete(todo.id)}>
        ✕
      </button>
    </li>
  )
}

export default TodoItem
