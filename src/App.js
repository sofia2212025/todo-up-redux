import "./App.css";
import AddTask from "./components/AddTask";
import TodoList from "./components/TodoList";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div className="App">
      <AddTask />
      <TodoList />
    </div>
  );
}

export default App;
