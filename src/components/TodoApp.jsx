import React, { useState } from 'react'
import TodoForm from './TodoForm'
import TodoList from './TodoList';

const TodoApp = () => {

    const [todos, setTodos] = useState([]);

    const addTodo = (text) => {
        setTodos([...todos, {id: Date.now() + Math.random(), text , completed: false}]);
    }

    const toggleTodo = (id) => {
        setTodos (
            todos.map(todo => 
                todo.id === id ? {...todo, completed: !todo.completed } : todo
            )
        )
    }

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id))
    }


  return (
    <div className='bg-white p-6 rounded-lg shadow-md w-80'>
      <h1 className='text-2xl font-bold text-center'>Todo App</h1>
      <TodoForm addTodo={addTodo}/>
      <TodoList 
      todos={todos}
      toggleTodo={toggleTodo}
      deleteTodo={deleteTodo}
      />
    </div>
  )
}

export default TodoApp
