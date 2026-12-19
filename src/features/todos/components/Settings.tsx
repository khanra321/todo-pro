type SettingsProps = {
  theme: "light" | "dark";
  onThemeToggle: () => void;
  onNavigate: (page: string) => void;
};

export function Settings({
  theme,
  onThemeToggle,
  onNavigate,
}: SettingsProps) {
  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
          Settings
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Manage your application preferences.
        </p>
      </div>

      {/* Appearance */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
          Appearance
        </h3>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Customize how Todo Pro looks on your device.
        </p>

        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="font-medium text-slate-700 dark:text-slate-200">
              Theme Mode
            </p>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Current theme: {theme}
            </p>
          </div>

          <button
            type="button"
            onClick={onThemeToggle}
            className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
          >
            Switch to {theme === "light" ? "Dark" : "Light"}
          </button>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
          Notifications
        </h3>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Manage your notification preferences.
        </p>

        <button
          type="button"
          onClick={() => onNavigate("notifications")}
          className="mt-4 rounded-lg border border-green-600 px-4 py-2 text-sm font-medium text-green-600 hover:bg-green-50 dark:hover:bg-green-950"
        >
          Manage Notifications
        </button>
      </div>

      {/* Profile Settings */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
          Account
        </h3>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Manage your personal account information.
        </p>

        <button
          type="button"
          onClick={() => onNavigate("profile")}
          className="mt-4 rounded-lg border border-green-600 px-4 py-2 text-sm font-medium text-green-600 hover:bg-green-50 dark:hover:bg-green-950"
        >
          Manage Profile
        </button>
      </div>

      {/* App Information */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
          Application Information
        </h3>

        <div className="mt-4 flex justify-between text-sm">
          <span className="text-slate-500 dark:text-slate-400">
            Application
          </span>

          <span className="font-medium text-slate-700 dark:text-slate-200">
            Todo Pro
          </span>
        </div>

        <div className="mt-3 flex justify-between text-sm">
          <span className="text-slate-500 dark:text-slate-400">
            Version
          </span>

          <span className="font-medium text-slate-700 dark:text-slate-200">
            1.0.0
          </span>
        </div>
      </div>

    </div>
  );
}