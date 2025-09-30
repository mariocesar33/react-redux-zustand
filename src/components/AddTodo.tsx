import { useState, type FormEvent } from 'react'

import { useDispatch } from 'react-redux'
import { add } from '../store'


export function AddTodo() {
  const [newTodo, setNewTodo] = useState('')

  const dispatch = useDispatch()

  function handleNewTodo(e: FormEvent) {
    e.preventDefault()
    
    dispatch(add({
      newTodo,
    }))
  }
  
  return (
    <form 
      onSubmit={handleNewTodo}
      className='flex flex-col gap-y-4'
    >
      <input 
        type="text" 
        placeholder="Novo todo" 
        value={newTodo} 
        onChange={(e) => setNewTodo(e.target.value)} 
        className='border p-2'
      />
      <button 
        type="submit"
        className='bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors'
      >
        Adicionar
      </button>
    </form>
  )
}