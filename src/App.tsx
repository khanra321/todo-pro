
import { useEffect, useState } from "react";

import { useTodos } from "./features/todos/hooks/useTodos";
import { Dashboard } from "./pages/Dashboard";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import { TodoManagement } from "./features/todos/components/TodoManagement";

export default function App() {

  // Todo State
  const todoState = useTodos();

  // Header Search
  const {search, setSearch,} = todoState;

  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [activePage, setActivePage] = useState("dashboard");

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );
  }, [theme]);
  
  useEffect(() => {
  if (activePage === "completed") {
    todoState.setFilter("completed");
  }
}, [activePage]);

  function handleThemeToggle() {
    setTheme((prevTheme) =>
      prevTheme === "light" ? "dark" : "light"
    );
  }
  function handleNavigate(page: string) {
    setActivePage(page);

    if (page === "completed") {
      todoState.setFilter("completed");
    } else {
      todoState.setFilter("all");
    }
  }

  return (
    <DashboardLayout
      theme={theme}
      onThemeToggle={handleThemeToggle}
      activePage={activePage}
      onNavigate={handleNavigate}
      search={search}
      onSearchChange={setSearch}
    >
      {activePage === "dashboard" && (
        <Dashboard {...todoState}/>
      )}

      {activePage === "tasks" && (
        <TodoManagement {...todoState}/>
      )}

      {activePage === "today" && (
        <TodoManagement
          {...todoState}
          filteredTodos={todoState.getTodayFilteredTodos(todoState.filter)}
        />
      )}

      {activePage === "upcoming" && (
        <TodoManagement
          {...todoState}
          filteredTodos={todoState.getUpcomingFilteredTodos(
            todoState.filter
          )}
        />
      )}

      {activePage === "completed" && (
        <TodoManagement
          {...todoState}
          filteredTodos={todoState.getFilteredTodos(todoState.filter)}
        />
      )}
      {activePage === "overdue" && (
        <TodoManagement
          {...todoState}
          filteredTodos={todoState.getOverdueFilteredTodos(
            todoState.filter
          )}
        />
      )}

      {activePage === "settings" && (
        <h2 className="text-2xl font-bold">Settings</h2>
      )}
    </DashboardLayout>
  );
}
