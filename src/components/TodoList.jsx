import React from 'react'
import TodoItem from './TodoItem'

const TodoList = ({todos, toggleTodo, deleteTodo}) => {
  return (
    <div>
      <ul className='space-y-2'>
         {todos.map(todo => (
            <TodoItem 
            key={todo.id}
            todo={todo}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
            />
         ))}
      </ul>
    </div>
  )
}

export default TodoList
