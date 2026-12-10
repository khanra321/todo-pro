export function Profile() {
  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
          My Profile
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Manage your personal information.
        </p>
      </div>

      {/* Profile Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">

        <div className="flex flex-col items-center gap-4 sm:flex-row">

          {/* Avatar */}
          <div className="flex size-20 items-center justify-center rounded-full bg-green-100 text-3xl font-bold text-green-700 dark:bg-green-500/20 dark:text-green-300">
            U
          </div>

          {/* User Info */}
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-semibold text-slate-800 dark:text-white">
              User
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Personal Account
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}