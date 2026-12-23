
import { useEffect, useState } from "react";

import { useTodos } from "./features/todos/hooks/useTodos";
import { Dashboard } from "./pages/Dashboard";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import { TodoManagement } from "./features/todos/components/TodoManagement";
import { Profile } from "./features/todos/components/Profile";
import { NotificationSettings } from "./features/todos/components/NotificationSettings";
import { Settings } from "./features/todos/components/Settings";
import { Help } from "./features/todos/components/Help";
import { About } from "./features/todos/components/About"


export default function App() {

  // Todo State
  const todoState = useTodos();

  // Header Search
  const { search, setSearch, } = todoState;

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return localStorage.getItem("todo-theme") === "dark"
      ? "dark"
      : "light";
  });
  const [activePage, setActivePage] = useState("dashboard");

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );
    localStorage.setItem("todo-theme", theme);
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
      todos={todoState.todos}
    >
      {activePage === "dashboard" && (
        <Dashboard {...todoState} />
      )}

      {activePage === "tasks" && (
        <TodoManagement {...todoState} />
      )}

      {activePage === "today" && (
        todoState.getTodayFilteredTodos(todoState.filter).length === 0 ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
            <div className="text-3xl mb-4 rounded-full bg-green-100 p-5 dark:bg-green-900/30">
              😜
            </div>

            <h2 className="text-xl font-semibold text-slate-700 dark:text-white">
              No tasks for today!
            </h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              You have nothing scheduled for today. Enjoy your day!
            </p>
          </div>
        ) : (
          <TodoManagement
            {...todoState}
            filteredTodos={todoState.getTodayFilteredTodos(todoState.filter)}
          />
        )
      )}

      {activePage === "upcoming" && (
        todoState.getUpcomingFilteredTodos(todoState.filter).length === 0 ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
            <div className="mb-4 rounded-full bg-blue-100 p-5 dark:bg-blue-900/30">
              <span className="text-4xl">📅</span>
            </div>

            <h2 className="text-xl font-semibold text-slate-700 dark:text-white">
              No upcoming tasks!
            </h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              You don't have any tasks scheduled for upcoming days.
            </p>
          </div>
        ) : (
          <TodoManagement
            {...todoState}
            filteredTodos={todoState.getUpcomingFilteredTodos(
              todoState.filter
            )}
          />
        )
      )}

      {activePage === "completed" && (
        <TodoManagement
          {...todoState}
          filteredTodos={todoState.getFilteredTodos(todoState.filter)}
        />
      )}
      {activePage === "overdue" && (
        todoState.getOverdueFilteredTodos(todoState.filter).length === 0 ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
            <div className="mb-4 rounded-full bg-red-100 p-5 dark:bg-red-900/30">
              <span className="text-4xl">🎉</span>
            </div>

            <h2 className="text-xl font-semibold text-slate-700 dark:text-white">
              No overdue tasks!
            </h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Great job! You have no pending overdue tasks.
            </p>
          </div>
        ) : (
          <TodoManagement
            {...todoState}
            filteredTodos={todoState.getOverdueFilteredTodos(
              todoState.filter
            )}
          />
        )
      )}


      {activePage === "settings" && (
        <Settings
          theme={theme}
          onThemeToggle={() =>
            setTheme((prev) => (prev === "light" ? "dark" : "light"))
          }
          onNavigate={handleNavigate}
        />
      )}
      {activePage === "profile" && <Profile />}

      {activePage === "notifications" && (
        <NotificationSettings />
      )}
      {activePage === "help" && <Help />}
      
      {activePage === "about" && <About />}

    </DashboardLayout>
  );
}
