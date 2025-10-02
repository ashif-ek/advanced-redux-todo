import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo } from "./todoSlice.jsx";
import TodoItem from "./TodoItem.jsx";
import { selectTodos, selectTodoCount } from "./selectors.jsx";

export default function App() {
  const [task, setTask] = useState("");
  const todos = useSelector(selectTodos);
  const count = useSelector(selectTodoCount);
  const dispatch = useDispatch();

  const handleAdd = () => {
    const trimmed = task.trim();
    if (!trimmed) return;
    dispatch(addTodo(trimmed));
    setTask("");
  };

  return (
    <div className="min-h-screen flex items-start justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Todo App</h1>

        {/* Input Section */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="Add a new task..."
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
          />
          <button
            onClick={handleAdd}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white font-medium hover:bg-blue-600 transition"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex justify-between items-center mb-4 text-sm text-gray-500">
            <span>{count} task{count !== 1 ? "s" : ""}</span>
            <span className="text-xs">RTK + Tailwind</span>
          </div>

          <ul className="space-y-2">
            {todos.length === 0 ? (
              <li className="text-center text-gray-400 py-2">No tasks yet — add one ✨</li>
            ) : (
              todos.map((t) => <TodoItem key={t.id} todo={t} />)
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
