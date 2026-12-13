export function NotificationSettings() {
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

      </div>

    </div>
  );
}