import { useDispatch } from "react-redux";
import { deleteTodo, editTodo } from "./todoSlice.jsx";
import { useState } from "react";

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const save = () => {
    const trimmed = text.trim();
    if (!trimmed) return; 
    dispatch(editTodo({ id: todo.id, text: trimmed }));
    setEditing(false);
  };

  return (
    <li className="flex items-center justify-between gap-3 p-2 rounded-md bg-white shadow-sm">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="w-3 h-3 rounded-full bg-accent/70" aria-hidden />
        {editing ? (
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="flex-1 p-2 border border-slate-200 rounded-md text-sm"
            onKeyDown={(e) => e.key === "Enter" && save()}
          />
        ) : (
          <p className="truncate text-sm text-primary/90">{todo.text}</p>
        )}
      </div>

      <div className="flex items-center gap-2">
        {editing ? (
          <>
            <button
              onClick={save}
              className="px-3 py-1 text-sm rounded-md bg-accent text-white hover:brightness-95"
            >
              Save
            </button>
            <button
              onClick={() => {
                setText(todo.text);
                setEditing(false);
              }}
              className="px-2 py-1 text-sm rounded-md border border-slate-200"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditing(true)}
              className="px-2 py-1 text-sm rounded-md border border-slate-200"
              aria-label={`Edit ${todo.text}`}
            >
              Edit
            </button>
            <button
              onClick={() => dispatch(deleteTodo(todo.id))}
              className="px-2 py-1 text-sm rounded-md text-red-600 hover:bg-red-50"
              aria-label={`Delete ${todo.text}`}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}
