import { useEffect, useState } from "react";
import type { Todo } from "../../todos/types/todo.types";

type Notification = {
  id: number;
  title: string;
  message: string;
  type: "overdue" | "upcoming";
  read: boolean;
};

export function useNotifications(todos: Todo[]) {
  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem("todo-notifications");
    return saved ? JSON.parse(saved) : [];
  });

  const taskReminder =
    localStorage.getItem("task-reminder") !== "false";

  const dueDateAlert =
    localStorage.getItem("due-date-alert") !== "false";

  const overdueAlert =
    localStorage.getItem("overdue-alert") !== "false";

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];

    const newNotifications: Notification[] = [];

    todos.forEach((todo) => {
      if (todo.completed || !todo.dueDate) return;

      if (todo.dueDate < today && overdueAlert && taskReminder) {
        newNotifications.push({
          id: todo.id,
          title: "Overdue Task",
          message: todo.title,
          type: "overdue",
          read: false,
        });
      }

      if (todo.dueDate > today && dueDateAlert && taskReminder) {
        newNotifications.push({
          id: todo.id,
          title: "Upcoming Task",
          message: todo.title,
          type: "upcoming",
          read: false,
        });
      }
    });

    setNotifications((previous) => {
      return newNotifications.map((item) => {
        const existing = previous.find(
          (notification) => notification.id === item.id &&
            notification.type === item.type
        );

        return existing
          ? { ...item, read: existing.read }
          : item;
      });
    });
  }, [todos, taskReminder, dueDateAlert, overdueAlert]);

  useEffect(() => {
    localStorage.setItem(
      "todo-notifications",
      JSON.stringify(notifications)
    );
  }, [notifications]);

  function markAsRead(id: number, type: Notification["type"]) {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id && item.type === type
          ? { ...item, read: true }
          : item
      )
    );
  }

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  return {
    notifications,
    unreadCount,
    markAsRead,
  };
}