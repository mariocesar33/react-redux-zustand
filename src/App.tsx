import { Provider as ReduxProvider } from 'react-redux'

import { AddTodo } from "./components/AddTodo";
import { TodoList } from "./components/todoList";
import { store } from './store';

export function App() {

  return (
    <ReduxProvider store={store}>
      <div className="flex flex-col gap-y-3.5 mx-auto max-w-2xl p-4">
        <TodoList />
        <AddTodo />
      </div>
    </ReduxProvider>
  )
}