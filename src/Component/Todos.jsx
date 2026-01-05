import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo } from '../Features/Todo/TodoSlice'

const Todos = () => {
   
    const todos = useSelector(state => state.todo.todos)

  const  dispatch=useDispatch()
  return (
    <div >
       <div className='text-xl font-bold text-amber-600 p-1 mt-1'>Todos</div>
         <ul className="list-none max-w-3xl mx-auto">
        {todos.map((todo) => (
          <li
            className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded"
            key={todo.id}
          >
            <div className='text-white'>{todo.text}</div>
            <button
             onClick={() => dispatch(removeTodo(todo.id))}
              className="text-white bg-red-500 border-0 py-1 px-4 focus:outline-none hover:bg-red-600 rounded text-md"
            >
             <span class="material-symbols-outlined">delete</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Todos
