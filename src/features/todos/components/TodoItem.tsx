
import { useState } from "react";
import type { Todo } from "../types/todo.types";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newTitle: string) => void;
};

export function TodoItem({
  todo,
  onToggle,
  onDelete,
  onEdit,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  function handleSave() {
    if (editTitle.trim() === "") return;

    onEdit(todo.id, editTitle.trim());
    setIsEditing(false);
  }

  function handleCancel() {
    setEditTitle(todo.title);
    setIsEditing(false);
  }

  const createdDate = todo.createdAt
    ? new Date(todo.createdAt).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Date unavailable";

  const dueDate = todo.dueDate
    ? new Date(todo.dueDate + "T00:00:00").toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      )
    : null;

  return (
    <li className="flex flex-wrap items-start gap-3 rounded-lg border border-slate-200 bg-white p-3 transition-colors dark:border-slate-700 dark:bg-slate-800 sm:flex-nowrap">

      {/* Checkbox */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="mt-1 size-5 shrink-0 accent-green-600"
      />

      {/* Todo Content */}
      <div className="min-w-0 flex-1">

        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full min-w-0 rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-800 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-green-900"
            autoFocus
          />
        ) : (
          <>
            {/* Todo Title */}
            <span
              className={`block break-words ${
                todo.completed
                  ? "text-slate-400 line-through dark:text-slate-500"
                  : "text-slate-700 dark:text-slate-200"
              }`}
            >
              {todo.title}
            </span>

            {/* Todo Dates */}
            <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-400 dark:text-slate-500">
              <span>Created: {createdDate}</span>

              {dueDate && (
                <span className="text-red-400 dark:text-red-400">
                  Due: {dueDate}
                </span>
              )}
            </div>
          </>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex w-full shrink-0 items-center justify-end gap-1 sm:w-auto">

        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="shrink-0 rounded-md px-2 py-1 text-sm font-medium text-green-600 transition-colors hover:bg-green-500 hover:text-white dark:text-green-400"
            >
              Save
            </button>

            <button
              onClick={handleCancel}
              className="shrink-0 rounded-md px-2 py-1 text-sm font-medium text-orange-600 transition-colors hover:bg-orange-500 hover:text-white dark:text-orange-400"
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="shrink-0 rounded-md px-2 py-1 text-sm font-medium text-green-500 hover:bg-green-500 hover:text-white"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => onDelete(todo.id)}
          className="shrink-0 rounded-md px-2 py-1 text-sm font-medium text-red-600 transition-colors hover:bg-red-500 hover:text-white dark:text-red-400"
        >
          Delete
        </button>

      </div>
    </li>
  );
}