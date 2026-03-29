import { useCallback, useState } from "react";
import Todo from "./Todo";
import { todos } from "./assets/todos";
import AddEditTodo from "./AddEditTodo";

export default function TodoList() {
  const [addEditTodo, setAddEditTodo] = useState(false);
  const [todoList, setTodoList] = useState(todos);

  const addTodoOnClick = () => {
    setAddEditTodo(true);
  };

  const resetAddEditMode = () => {
    setAddEditTodo(false);
  };

  const addTodo = (desc) => {
    const newTodo = {
        // Use a more robust ID generator (like a library or a timestamp/random number)
        // For simplicity here, we use the current length + 1, but be aware of edge cases.
        id: desc + '-' + new Date(), 
        description: desc,
        completed: false
    };
    setTodoList(prevTodos => {
        // Return a new array containing all previous todos PLUS the new todo.
        return [...prevTodos, newTodo];
    });
    console.log(todoList);
    resetAddEditMode()
  }

  const deleteSelectedTodo = useCallback((id) => {
    setTodoList((prev) => prev.filter((todo) => todo.id !== id))
  }, [])

  const updateTodo = useCallback((id, value) => {
    setTodoList(prev => {
      const editedTodo = prev.map(todo => todo.id === id ? {...todo, description: value}: {...todo})
      return editedTodo;
    })
  }, [])

  const todoComplete = useCallback((id) => {
    setTodoList(prev => prev.map((todo) => todo.id === id ? {...todo, completed: !todo.completed}: {...todo}))
  }, [])
  return (
    <>
      <ul className="flex flex-col gap-2">
        {todoList.map((todo) => {
          return (
            <li key={todo.id} className="p-2.5 bg-orange-100">
              <Todo todo={todo} deleteSelectedTodo={deleteSelectedTodo} updateTodo={updateTodo} todoComplete={todoComplete}  />{" "}
            </li>
          );
        })}
        {addEditTodo && <AddEditTodo closeTodo={resetAddEditMode} addTodo={addTodo} />}
        {!addEditTodo && (
          <li
            className="p-2.5 text-blue-500 cursor-pointer hover:underline"
            onClick={addTodoOnClick}
          >
            + Add New Task
          </li>
        )}
      </ul>
    </>
  );
}
