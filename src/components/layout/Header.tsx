
import { useEffect, useState } from "react";
import { useNotifications } from "../../features/todos/hooks/useNotifications.ts";
import type { Todo } from "../../features/todos/types/todo.types";

type HeaderProps = {
  theme: "light" | "dark";
  onThemeToggle: () => void;
  onSidebarToggle: () => void;
  onMobileMenuToggle: () => void;
  search: string;
  onSearchChange: (value: string) => void;
  onNavigate: (page: string) => void;
  todos: Todo[];
};

export function Header({
  theme,
  onThemeToggle,
  onSidebarToggle,
  onMobileMenuToggle,
  search,
  onSearchChange,
  onNavigate,
  todos,
}: HeaderProps) {
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const {
    notifications,
    unreadCount,
    markAsRead,
  } = useNotifications(todos);

  const [userName, setUserName] = useState(
    () => localStorage.getItem("profile-name") || "User"
  );

  useEffect(() => {
    function handleProfileUpdate(event: Event) {
      const customEvent = event as CustomEvent<{ name: string }>;
      setUserName(customEvent.detail.name);
    }

    window.addEventListener("profile-updated", handleProfileUpdate);

    return () => {
      window.removeEventListener("profile-updated", handleProfileUpdate);
    };
  }, []);
  return (
    <header className="relative z-50 flex h-16 shrink-0 items-center justify-between border-b border-green-600 bg-white px-3 dark:border-slate-700 dark:bg-slate-900 sm:px-6">

      {/* Left Side */}
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">

        {/* Mobile Menu */}
        <button
          type="button"
          onClick={onMobileMenuToggle}
          aria-label="Open sidebar"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800 md:hidden"
        >
          ☰
        </button>

        {/* Desktop Sidebar Toggle */}
        <button
          type="button"
          onClick={onSidebarToggle}
          aria-label="Toggle sidebar"
          className="hidden rounded-lg p-2 text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800 md:block"
        >
          ☰
        </button>

        {/* Logo */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="flex size-9 items-center justify-center rounded-xl bg-green-600 text-lg font-bold text-white sm:size-10 sm:text-xl">
            T
          </div>

          <div>
            <h1 className="text-base font-bold text-green-600 dark:text-green sm:text-lg">
              Todo Pro
            </h1>
            <p className="hidden text-xs text-slate-700 dark:text-slate-400 sm:block">
              Task Management
            </p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex shrink-0 items-center gap-1 sm:gap-4">

        {/* Search */}
        <div className="hidden items-center gap-2 rounded-lg border border-slate-400 px-3 py-1 md:flex dark:border-slate-700">
          <span className=" text-lg font-xl text-slate-800">⌕</span>

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks..."
            className="w-44 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 dark:text-white"
          />
        </div>

        {/* Notification */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setNotificationOpen((prev) => !prev)}
            className="relative rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Notifications"
          >
            🔔

            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {notificationOpen && (
            <div className="absolute right-0 top-12 z-50 w-80 rounded-xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900">

              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-800 dark:text-white">
                  Notifications
                </h3>

                <button
                  type="button"
                  onClick={() => setNotificationOpen(false)}
                  className="text-slate-500"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 max-h-72 space-y-3 overflow-y-auto">

                {notifications.length === 0 ? (
                  <p className="py-6 text-center text-sm text-slate-500">
                    No notifications yet.
                  </p>
                ) : (
                  notifications.map((notification) => (
                    <button
                      key={`${notification.type}-${notification.id}`}
                      type="button"
                      onClick={() => {
                        markAsRead(notification.id, notification.type);
                        setNotificationOpen(false);
                        onNavigate("tasks");
                      }}
                      className={`w-full rounded-lg border p-3 text-left ${notification.read
                          ? "border-slate-200 dark:border-slate-700"
                          : "border-green-300 bg-green-50 dark:border-green-800 dark:bg-green-950"
                        }`}
                    >
                      <p className="text-sm font-semibold text-slate-800 dark:text-white">
                        {notification.title}
                      </p>

                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                        {notification.message}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {notification.type === "overdue"
                          ? "Past due date"
                          : "Upcoming due date"}
                      </p>
                    </button>
                  ))
                )}

              </div>

              <button
                type="button"
                onClick={() => {
                  setNotificationOpen(false);
                  onNavigate("notifications");
                }}
                className="mt-4 w-full rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700"
              >
                Notification Settings
              </button>

            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={onThemeToggle}
          aria-label="Toggle theme"
          className="text-xl rounded-lg p-1 text-slate-600 hover:bg-slate-500 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {theme === "light" ? "🌙" : "🔆"}
        </button>

        {/* Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen((prev) => !prev)}
            aria-label="User profile"
            aria-expanded={profileOpen}
            className="flex items-center gap-2 rounded-lg p-1 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <div className="flex size-9 items-center justify-center rounded-full bg-green-100 font-bold text-green-700 dark:bg-green-500/20 dark:text-green-300">
              {userName.charAt(0).toUpperCase()}
            </div>

            <span className="hidden text-sm font-medium text-slate-700 dark:text-white lg:block">
              {userName}
            </span>
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-12 z-50 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900">

              <div className="border-b border-slate-200 px-3 py-2 dark:border-slate-700">
                <p className="text-sm font-semibold text-slate-800 dark:text-white">
                  {userName}
                </p>

                <p className="text-xs text-slate-500">
                  Personal Account
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  onNavigate("profile");
                }}
                className="mt-2 w-full rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                My Profile
              </button>

              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  onNavigate("settings");
                }}
                className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Account Settings
              </button>

              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
