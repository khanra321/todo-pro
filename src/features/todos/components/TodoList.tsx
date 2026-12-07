
import type { Todo } from "../types/todo.types";
import { TodoItem } from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newTitle: string) => void;
};

export function TodoList({
  todos,
  onToggle,
  onDelete,
  onEdit,
}: TodoListProps) {
  return (
    <div>
    {
      todos.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-slate-500 dark:text-slate-400">
            No tasks scheduled for today.
          </p>
          <p className="mt-1 text-sm text-slate-400 dark:text-slate-500">
            Enjoy your free time! 🎉
          </p>
        </div>
      ) : (
        < ul className="mt-6 space-y-3" >
          {
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggle}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            ))
          }
        </ul >
      )
    }
    </div>

  );
}
