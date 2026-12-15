import { useState } from "react";




export function NotificationSettings() {

    const [taskReminder, setTaskReminder] = useState(() => {
        return localStorage.getItem("task-reminder") !== "false";
    });

    const [dueDateAlert, setDueDateAlert] = useState(() => {
        return localStorage.getItem("due-date-alert") !== "false";
    });

    const [overdueAlert, setOverdueAlert] = useState(() => {
        return localStorage.getItem("overdue-alert") !== "false";
    });
    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                    Notifications
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Manage how you receive notifications.
                </p>
            </div>

            {/* Notification Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">

                <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
                    Notification Preferences
                </h3>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Choose which notifications you want to receive.
                </p>

                <div className="mt-6 divide-y divide-slate-200 dark:divide-slate-700">

                    {/* Task Reminder */}
                    <div className="flex items-center justify-between py-4">
                        <div>
                            <h4 className="font-medium text-slate-800 dark:text-white">
                                Task Reminder
                            </h4>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Get reminders about your pending tasks.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            checked={taskReminder}
                            onChange={(e) => {
                                const checked = e.target.checked;
                                setTaskReminder(checked);
                                localStorage.setItem("task-reminder", String(checked));
                            }}
                            className="size-5 accent-green-600"
                        />
                    </div>

                    {/* Due Date Alert */}
                    <div className="flex items-center justify-between py-4">
                        <div>
                            <h4 className="font-medium text-slate-800 dark:text-white">
                                Due Date Alert
                            </h4>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Get notified when a task is approaching its due date.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            checked={dueDateAlert}
                            onChange={(e) => {
                                const checked = e.target.checked;
                                setDueDateAlert(checked);
                                localStorage.setItem("due-date-alert", String(checked));
                            }}
                            className="size-5 accent-green-600"
                        />
                    </div>

                    {/* Overdue Alert */}
                    <div className="flex items-center justify-between py-4">
                        <div>
                            <h4 className="font-medium text-slate-800 dark:text-white">
                                Overdue Alert
                            </h4>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Get alerts about overdue tasks.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            checked={overdueAlert}
                            onChange={(e) => setOverdueAlert(e.target.checked)}
                            className="size-5 accent-green-600"
                        />
                    </div>

                </div>

            </div>

        </div>
    );
}