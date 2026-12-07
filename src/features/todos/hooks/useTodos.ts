
import { useEffect, useState } from "react";
import type { Todo } from "../types/todo.types";

const STORAGE_KEY = "todo-list";

export function useTodos() {
  const [task, setTask] = useState<string>("");

  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos = localStorage.getItem(STORAGE_KEY);

    if (!savedTodos) return [];

    const parsedTodos: Todo[] = JSON.parse(savedTodos);

    return parsedTodos.map((todo) => ({
      ...todo,
      createdAt: todo.createdAt ?? "",
    }));
  });

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState<
    "all" | "active" | "completed"
  >("all");

  const [dueDate, setDueDate] = useState<string>(() => {
    const today: Date = new Date();

    return [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");
  });


  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    if (task.trim() === "") return;

    const newTodo: Todo = {
      id: Date.now(),
      title: task.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      dueDate: dueDate,
    };

    setTodos((prevTodos) => [newTodo, ...prevTodos]);
    setTask("");
    // setDueDate("");
  }

  function toggleChecked(id: number) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }

  function removeTodo(id: number) {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  }

  const lenTodo = todos.length;

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

 
  // const todayTodos = todos.filter((todo) => {
  //   if (!todo.createdAt) return false;

  //   const todoDate = new Date(todo.createdAt);
  //   const today = new Date();

  //   return (
  //     todoDate.getDate() === today.getDate() &&
  //     todoDate.getMonth() === today.getMonth() &&
  //     todoDate.getFullYear() === today.getFullYear()
  //   );
  // });

  const todayDate = new Date();
  const todayString = [
    todayDate.getFullYear(),
    String(todayDate.getMonth() + 1).padStart(2, "0"),
    String(todayDate.getDate()).padStart(2, "0"),
  ].join("-");

  const todayTodos: Todo[] = todos.filter(
    (todo: Todo) => todo.dueDate === todayString
  );

  const upcomingTodos = todos.filter((todo) => {
    return todo.dueDate && todo.dueDate > todayString;
  });

  const overdueTodos = todos.filter((todo) => {
    return (
      todo.dueDate &&
      todo.dueDate < todayString &&
      !todo.completed
    );
  });

  function getUpcomingFilteredTodos(
    filterType: "all" | "active" | "completed"
  ) {
    return upcomingTodos.filter((todo) => {
      const matchesSearch = todo.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesFilter =
        filterType === "all" ||
        (filterType === "active" && !todo.completed) ||
        (filterType === "completed" && todo.completed);

      return matchesSearch && matchesFilter;
    });
  }

  function getOverdueFilteredTodos(
    filterType: "all" | "active" | "completed"
  ) {
    return overdueTodos.filter((todo) => {
      const matchesSearch = todo.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesFilter =
        filterType === "all" ||
        (filterType === "active" && !todo.completed) ||
        (filterType === "completed" && todo.completed);

      return matchesSearch && matchesFilter;
    });
  }

  function getFilteredTodos(
    filterType: "all" | "active" | "completed"
  ) {
    return todos.filter((todo) => {
      const matchesSearch = todo.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesFilter =
        filterType === "all" ||
        (filterType === "active" && !todo.completed) ||
        (filterType === "completed" && todo.completed);

      return matchesSearch && matchesFilter;
    });
  }
  function getTodayFilteredTodos(
    filterType: "all" | "active" | "completed"
  ) {
    return todayTodos.filter((todo) => {
      const matchesSearch = todo.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesFilter =
        filterType === "all" ||
        (filterType === "active" && !todo.completed) ||
        (filterType === "completed" && todo.completed);

      return matchesSearch && matchesFilter;
    });
  }

  const filteredTodos = getFilteredTodos(filter);

  function editTodo (id: number, newTitle: string){
    setTodos((prevTodo) =>
      prevTodo.map((todo) =>
        todo.id === id
          ? {...todo, title: newTitle}
          :todo
      )
    );
  }

  return {
    task,
    setTask,
    todos,
    addTodo,
    toggleChecked,
    removeTodo,
    lenTodo,
    completedCount,
    editTodo,
    filter,
    setFilter,
    filteredTodos,
    getFilteredTodos,
    todayTodos,
    getTodayFilteredTodos,
    search,
    setSearch,
    dueDate,
    setDueDate,
    upcomingTodos,
    getUpcomingFilteredTodos,
    overdueTodos,
    getOverdueFilteredTodos,
  };
}
 