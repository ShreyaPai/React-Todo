import { useState } from "react";
import checkIcon from "./assets/check.svg";
import crossIcon from "./assets/xmark.svg";

export default function AddEditTodo({ closeTodo, addTodo, todoDesc = '', isEditTodo = false, updateTodo }) {
  const [taskName, setTaskName] = useState(todoDesc);

  const handleSaveChangesOnClk = () => {
    if (isEditTodo) {
      updateTodo(taskName)
    } else {
      addTodo(taskName);
    }
  }

  const handleAddEditNewTodo = (event) => {
    setTaskName(event.target.value);
  };

  return (
    <div className="flex items-center justify-between mb-4 bg-orange-100">
      <input
        type="text"
        id="todo-desc"
        className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-2 py-2.5 shadow-xs placeholder:text-body"
        required
        value={taskName}
        onChange={handleAddEditNewTodo}
      />
      <div className="flex space-x-2">
        <button
          className="p-1 rounded hover:bg-orange-200"
          aria-label="Delete Todo"
          onClick={closeTodo}
        >
          <img src={crossIcon} alt="cancel" className="w-5 h-5" />{" "}
        </button>
        <button
          className="p-1 rounded  hover:bg-orange-200"
          aria-label="Edit Todo"
          onClick={handleSaveChangesOnClk}
        >
          <img src={checkIcon} alt="add" className="w-5 h-5" />{" "}
          {/* Added icon size */}
        </button>
      </div>
    </div>
  );
}
