import React from 'react'

const TodoItem = ({todo, toggleTodo, deleteTodo}) => {
  return (
    <li className='flex-between border rounded px-3 py-2 '>
        <span
        onClick={() => toggleTodo(todo.id)}
        className={`cursor-pointer ${
            todo.completed ? "line-through text-gray-400" : ""
        }`}
        >
            {todo.text}
        </span>

        <button 
        onClick={() => deleteTodo(todo.id)}
        >❌</button>
    </li>
  )
}

export default TodoItem
