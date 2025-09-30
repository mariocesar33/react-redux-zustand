import { useAppSelector } from '../store'

export function TodoList() {
  const todos = useAppSelector(store => {
    return store.todo
  })

  
  console.log(todos)
  return (
    <ul className="list-disc pl-5">
      {todos.map((todo, index) => (
        <li key={index}>{todo}</li>
      ))}
    </ul>
  )
}