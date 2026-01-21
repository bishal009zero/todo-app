import React, { useState } from 'react'

const TodoForm = ({addTodo}) => {

    const [text, setText] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        addTodo(text);
        setText("");
    }


  return (
    <form 
    onSubmit={handleSubmit}
    className='flex gap-2 mb-4'
    >
        <input 
        className='flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-blue-400'
        type="text" 
        placeholder='Add a task...'
        value={text}
        onChange={(e) => setText(e.target.value)}
        />
        <button className='bg-blue-500 text-white px-4 rounded hover:bg-blue-600'>Add</button>
    </form>
  )
}

export default TodoForm
