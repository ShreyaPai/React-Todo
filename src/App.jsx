import "./App.css";
import TodoList from "./TodoList";

function App() {
  return (
    <div >
      <header className="flex p-8 justify-center">
        <h1 className="text-xl font-bold underline font-serif">Todo List</h1>
      </header>
      <main className="flex p-2 justify-center">
        <TodoList />
      </main>
    </div>
  );
}

export default App;
