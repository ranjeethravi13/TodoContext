import { TodoProvider } from "./Context/TodoContext"
import Parent from "./Components/Parent"

function App() {
  return(
    <TodoProvider>
      <Parent />
    </TodoProvider>

  )
}

export default App
