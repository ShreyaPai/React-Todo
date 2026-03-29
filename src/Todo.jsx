import { memo, useState } from "react";
import deleteIcon from "./assets/delete.svg";
import editIcon from "./assets/edit.svg";
import AddEditTodo from "./AddEditTodo";

function Todo({ todo, deleteSelectedTodo, updateTodo, todoComplete }) {
  const [todoDesc, setTodoDesc] = useState(todo.description);
  const [isEditTodo, setIsEditTodo] = useState(false);

  const deleteTodo = (id) => {
    deleteSelectedTodo(id);
  };

  const saveEditedChanges = (desc) => {
    setTodoDesc(desc)
    updateTodo(todo.id, desc)
    setIsEditTodo(false);
  }

  const editTodo = () => {
    setIsEditTodo(true);
  };

  const markTodoAsComplete = (id) => {
    todoComplete(id)
  }

  let labelClassName = "select-none ms-2 text-sm font-medium text-heading"

  if (todo.completed) {
    labelClassName += ' line-through text-gray-400'
  }

  return (
    <div className="flex items-center justify-between mb-4">
      {!isEditTodo ? (
        <>
          <input
            id="default-checkbox"
            type="checkbox"
            onChange={() => markTodoAsComplete(todo.id)}
            value=""
            checked={todo.completed}
            className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft"
          />
          <label
            htmlFor="default-checkbox"
            className={labelClassName}
          >
            {todoDesc}
          </label>
          <div className="flex space-x-2">
            {" "}
            {/* Added a container with space between items */}
            <button
              className="p-1 rounded hover:bg-orange-200"
              aria-label="Delete Todo"
              onClick={() => deleteTodo(todo.id)}
            >
              <img src={deleteIcon} alt="delete icon" className="w-5 h-5" />{" "}
            </button>
            <button
              className="p-1 rounded  hover:bg-orange-200"
              aria-label="Edit Todo"
              onClick={editTodo}
            >
              <img src={editIcon} alt="edit icon" className="w-5 h-5" />{" "}
            </button>
          </div>{" "}
        </>
      ) : (
        <AddEditTodo  todoDesc={todoDesc} isEditTodo={isEditTodo} closeTodo={() => setIsEditTodo(false)} updateTodo={saveEditedChanges}   />
      )}
    </div>
  );
}

export default memo(Todo)
