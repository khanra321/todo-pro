import { useState } from "react";

export function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(() => {
    return localStorage.getItem("profile-name") || "User";
  });

  const [email, setEmail] = useState(() => {
    return localStorage.getItem("profile-email") || "user@example.com";
  });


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

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap">

          {/* Avatar */}
          <div className="flex size-20 items-center justify-center rounded-full bg-green-100 text-3xl font-bold text-green-700 dark:bg-green-500/20 dark:text-green-300">
            {name.charAt(0).toUpperCase()}
          </div>

          {/* User Info */}
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-semibold text-slate-800 dark:text-white">
              {name}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {email}
            </p>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Personal Account
            </p>
          </div>
          {/*Edit frofile button*/}

          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
          >
            Edit Profile
          </button>
          {isEditing && (
            <div className="mt-6 space-y-4 border-t border-slate-200 pt-5 dark:border-slate-700">

              {/* Name */}
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-green-600 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-green-600 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (name.trim() === "" || email.trim() === "") {
                      return;
                    }

                    const updatedName = name.trim();
                    const updatedEmail = email.trim();

                    setName(updatedName);
                    setEmail(updatedEmail);

                    localStorage.setItem("profile-name", updatedName);
                    localStorage.setItem("profile-email", updatedEmail);

                    window.dispatchEvent(
                      new CustomEvent("profile-updated", {
                        detail: { name: updatedName },
                      })
                    );

                    setIsEditing(false);
                  }}
                  className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                >
                  Save Changes
                </button>
              </div>

            </div>
          )}


        </div>

      </div>

    </div>
  );
}