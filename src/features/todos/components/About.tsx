export function About() {
  const features = [
    "Create, edit and delete tasks",
    "Track task completion and progress",
    "Set due dates for your tasks",
    "Search and filter tasks",
    "Track today's, upcoming and overdue tasks",
    "Get task notifications",
    "Light and dark theme support",
    "Automatic LocalStorage saving",
  ];

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
          About Todo Pro
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Learn more about your task management application.
        </p>
      </div>

      {/* App Introduction */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">

        <div className="flex items-center gap-4">
          <div className="flex size-14 items-center justify-center rounded-xl bg-green-600 text-2xl font-bold text-white">
            T
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">
              Todo Pro
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Smart Task Management
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-300">
          Todo Pro is a modern task management application
          designed to help you organize your daily activities,
          manage deadlines and track your productivity.
          It provides a simple and professional workspace
          to keep your tasks organized.
        </p>
      </div>

      {/* Features */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">

        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
          Key Features
        </h3>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-start gap-3"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-600 dark:bg-green-950">
                ✓
              </span>

              <p className="text-sm text-slate-600 dark:text-slate-300">
                {feature}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Technology */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">

        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
          Built With
        </h3>

        <div className="mt-4 flex flex-wrap gap-2">
          {["React", "TypeScript", "Tailwind CSS", "Vite"].map(
            (technology) => (
              <span
                key={technology}
                className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {technology}
              </span>
            )
          )}
        </div>
      </div>

      {/* Version */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">

        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
          Application Information
        </h3>

        <div className="mt-4 flex justify-between text-sm">
          <span className="text-slate-500 dark:text-slate-400">
            Application Name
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

      <p className="pb-2 text-center text-xs text-slate-400">
        Made with care for better productivity.
      </p>

    </div>
  );
}