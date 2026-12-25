import { useState } from "react";

const faqs = [
  {
    question: "How do I add a new task?",
    answer:
      "Go to My Tasks, enter your task title, select a due date and click the Add Task button.",
  },
  {
    question: "How do I edit a task?",
    answer:
      "Find your task in the task list and click the Edit button. Update the title and save your changes.",
  },
  {
    question: "How do I delete a task?",
    answer:
      "Click the Delete button next to the task you want to remove.",
  },
  {
    question: "How do I complete a task?",
    answer:
      "Click the checkbox beside your task to mark it as completed. Click again to undo.",
  },
  {
    question: "What is the Overdue section?",
    answer:
      "It displays incomplete tasks whose due dates have already passed.",
  },
  {
    question: "Will my tasks be saved?",
    answer:
      "Yes. Todo Pro currently saves your tasks in your browser's LocalStorage.",
  },
];

export function Help() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
          Help & Support
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Find answers and learn how to use Todo Pro.
        </p>
      </div>

      {/* Getting Started */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
          Getting Started
        </h3>

        <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <p>1. Open My Tasks from the sidebar.</p>
          <p>2. Enter your task title.</p>
          <p>3. Select a due date.</p>
          <p>4. Click Add Task.</p>
          <p>5. Track and manage your tasks from the dashboard.</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">

        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
          Frequently Asked Questions
        </h3>

        <div className="mt-5 space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-lg border border-slate-200 dark:border-slate-700"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenIndex(
                    openIndex === index ? null : index
                  )
                }
                className="flex w-full items-center justify-between gap-3 p-4 text-left"
              >
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  {faq.question}
                </span>

                <span className="text-lg text-green-600">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <p className="border-t border-slate-200 px-4 py-3 text-sm leading-6 text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>

      {/* Support */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
          Need More Help ?
        </h3>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          If you are facing any problems while using Todo Pro,
          feel free to contact our support team.
        </p>

        <a
          href="mailto:support@todopro.com"
          className="mt-4 inline-block rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          Contact Support
        </a>
      </div>

    </div>
  );
}