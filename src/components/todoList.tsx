import { useSelector } from 'react-redux'

export function TodoList() {
  const todos = useSelector(store => {
    return store.todo
  })

  
  console.log(todos)
  return (
    <ul className="list-disc pl-5">
      {todos.map(todo => (
        <li key={todo}>{todo}</li>
      ))}
    </ul>
  )
}