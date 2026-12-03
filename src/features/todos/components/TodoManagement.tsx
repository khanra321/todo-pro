
import type { Todo } from "../types/todo.types";

import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";
import { TodoStats } from "./TodoStats";
import { TodoFilter } from "./TodoFilter";
import { TodoSearch } from "./TodoSearch";

type TodoManagementProps = {
  task: string;
  setTask: (task: string) => void;
  todos: Todo[];
  filteredTodos: Todo[];
  addTodo: () => void;
  toggleChecked: (id: number) => void;
  removeTodo: (id: number) => void;
  editTodo: (id: number, newTitle: string) => void;
  lenTodo: number;
  completedCount: number;
  filter: "all" | "active" | "completed";
  setFilter: (filter: "all" | "active" | "completed") => void;
  search: string;
  setSearch: (search: string) => void;
  dueDate: string;
  setDueDate: (value: string) => void;
};

export function TodoManagement({
  task,
  setTask,
  todos,
  filteredTodos,
  addTodo,
  toggleChecked,
  removeTodo,
  editTodo,
  lenTodo,
  completedCount,
  filter,
  setFilter,
  search,
  setSearch,
  dueDate,
  setDueDate,
}: TodoManagementProps) {
  return (
    <section className="rounded-xl border border-green-600 bg-white p-3 dark:border-slate-700 dark:bg-slate-900 sm:p-5">

      {/* Task Heading */}
      <div className="mb-4 sm:mb-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          My Tasks
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Manage and organize your daily tasks.
        </p>
      </div>

      {/* Add Todo */}
      <TodoForm
        task={task}
        onTaskChange={setTask}
        onAdd={addTodo}
        dueDate={dueDate}
        onDueDateChange={setDueDate}

      />

      {/* Search and Filter */}
      <div className="mt-4 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:justify-between">
        <TodoFilter
          filter={filter}
          onFilterChange={setFilter}
        />

        <TodoSearch
          search={search}
          onSearchChange={setSearch}
        />
      </div>

      {/* Todo List */}
      <div className="mt-4 pr-1 sm:mt-6">
        <TodoList
          todos={filteredTodos}
          onToggle={toggleChecked}
          onDelete={removeTodo}
          onEdit={editTodo}
        />

        {/* Empty State */}
        {filteredTodos.length === 0 && (
          <p className="mt-6 text-center text-sm text-slate-400">
            {todos.length === 0
              ? "No task added yet. Create your first task."
              : search.trim() !== ""
                ? "No matching tasks found."
                : filter === "active"
                  ? "Active tasks not found."
                  : "Completed tasks not found."
            }
          </p>
        )}
      </div>

      {/* Todo Stats */}
      <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-700">
        <TodoStats
          total={lenTodo}
          completed={completedCount}
        />
      </div>

    </section>
  );
}
